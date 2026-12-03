import {
  PDFArray,
  PDFDict,
  PDFDocument,
  PDFName,
  PDFPage,
  PDFRawStream,
  PDFRef,
  decodePDFRawStream,
} from 'pdf-lib';

export interface VectorPatchRequest {
  originalText: string;
  newText: string;
  origX: number;
  origY: number;
  origFontSize?: number;
  newX: number;
  newY: number;
  maskRectId?: string;
}

export interface VectorPatchResult {
  patchedRequests: Set<VectorPatchRequest>;
  patchedMaskIds: Set<string>;
}

interface FontCMap {
  fontKey: string;
  isType0: boolean;
  isWinAnsi: boolean;
  cidBytes: 1 | 2;
  cidToUnicode: Map<string, string>;
  unicodeToCid: Map<string, string>;
}

type Token =
  | { type: 'string'; start: number; end: number; bytes: Uint8Array }
  | { type: 'hex'; start: number; end: number; bytes: Uint8Array }
  | { type: 'array'; start: number; end: number; items: Token[] }
  | { type: 'dict'; start: number; end: number }
  | { type: 'name'; start: number; end: number; value: string }
  | { type: 'number'; start: number; end: number; value: number }
  | { type: 'keyword'; start: number; end: number; value: string };

interface TextRun {
  streamIndex: number;
  replaceStart: number;
  replaceEnd: number;
  operator: 'Tj' | 'TJ';
  fontKey: string;
  fontSize: number;
  x: number;
  y: number;
  decodedText: string;
  decodedWithSpaces: string;
}

interface BytePatch {
  start: number;
  end: number;
  replacement: Uint8Array;
}

// Windows-1252 (WinAnsiEncoding) 0x80 - 0x9F mapping
const WINANSI_HIGH_MAP: Record<number, string> = {
  0x80: '\u20AC', // €
  0x82: '\u201A', // ‚
  0x83: '\u0192', // ƒ
  0x84: '\u201E', // „
  0x85: '\u2026', // …
  0x86: '\u2020', // †
  0x87: '\u2021', // ‡
  0x88: '\u02C6', // ˆ
  0x89: '\u2030', // ‰
  0x8a: '\u0160', // Š
  0x8b: '\u2039', // ‹
  0x8c: '\u0152', // Œ
  0x8e: '\u017D', // Ž
  0x91: '\u2018', // ‘
  0x92: '\u2019', // ’
  0x93: '\u201C', // “
  0x94: '\u201D', // ”
  0x95: '\u2022', // •
  0x96: '\u2013', // –
  0x97: '\u2014', // —
  0x98: '\u02DC', // ˜
  0x99: '\u2122', // ™
  0x9a: '\u0161', // š
  0x9b: '\u203A', // ›
  0x9c: '\u0153', // œ
  0x9e: '\u017E', // ž
  0x9f: '\u0178', // Ÿ
};

const UNICODE_TO_WINANSI = new Map<string, number>();
for (let c = 0x20; c <= 0x7e; c++) {
  UNICODE_TO_WINANSI.set(String.fromCharCode(c), c);
}
for (const [codeStr, ch] of Object.entries(WINANSI_HIGH_MAP)) {
  UNICODE_TO_WINANSI.set(ch, Number(codeStr));
}
for (let c = 0xa0; c <= 0xff; c++) {
  UNICODE_TO_WINANSI.set(String.fromCharCode(c), c);
}

function winAnsiByteToChar(b: number): string {
  if (b >= 0x20 && b <= 0x7e) return String.fromCharCode(b);
  if (b >= 0x80 && b <= 0x9f) return WINANSI_HIGH_MAP[b] ?? '';
  if (b >= 0xa0 && b <= 0xff) return String.fromCharCode(b);
  return '';
}

function bytesToLatin1(bytes: Uint8Array): string {
  let out = '';
  const chunkSize = 8192;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    out += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return out;
}

function asciiToBytes(str: string): Uint8Array {
  const out = new Uint8Array(str.length);
  for (let i = 0; i < str.length; i++) {
    out[i] = str.charCodeAt(i) & 0xff;
  }
  return out;
}

function hexToUtf16String(hex: string): string {
  const clean = hex.replace(/\s+/g, '');
  if (!clean) return '';
  if (clean.length <= 2) {
    return String.fromCharCode(parseInt(clean, 16));
  }
  const padded = clean.length % 4 === 0 ? clean : clean.padStart(Math.ceil(clean.length / 4) * 4, '0');
  let out = '';
  for (let i = 0; i < padded.length; i += 4) {
    const codeUnit = parseInt(padded.slice(i, i + 4), 16);
    if (!Number.isNaN(codeUnit)) {
      out += String.fromCharCode(codeUnit);
    }
  }
  return out;
}

function bytesToHexUpper(bytes: Uint8Array): string {
  let out = '';
  for (let i = 0; i < bytes.length; i++) {
    out += bytes[i].toString(16).padStart(2, '0').toUpperCase();
  }
  return out;
}

function normalizeWhitespace(s: string): string {
  return s.replace(/\s+/g, ' ').trim();
}

function parseToUnicodeCMap(cmapText: string): {
  cidToUnicode: Map<string, string>;
  unicodeToCid: Map<string, string>;
  cidBytes: 1 | 2;
} {
  const cidToUnicode = new Map<string, string>();
  const unicodeToCid = new Map<string, string>();
  let detectedCidBytes: 1 | 2 = 2;

  const registerMapping = (cidHexRaw: string, uniStr: string) => {
    const cidHex = cidHexRaw.toUpperCase();
    if (cidHex.length <= 2) detectedCidBytes = 1;
    else detectedCidBytes = 2;

    if (!uniStr) return;
    cidToUnicode.set(cidHex, uniStr);
    // Apenas caracteres simples (1 code point) vão para o mapa reverso
    const chars = Array.from(uniStr);
    if (chars.length === 1 && !unicodeToCid.has(chars[0])) {
      unicodeToCid.set(chars[0], cidHex);
    }
  };

  // 1. beginbfchar ... endbfchar
  const bfcharRegex = /beginbfchar([\s\S]*?)endbfchar/g;
  let blockMatch: RegExpExecArray | null;
  while ((blockMatch = bfcharRegex.exec(cmapText)) !== null) {
    const body = blockMatch[1];
    const pairRegex = /<([0-9a-fA-F]+)>\s*<([0-9a-fA-F]+)>/g;
    let m: RegExpExecArray | null;
    while ((m = pairRegex.exec(body)) !== null) {
      const cidHex = m[1];
      const uniStr = hexToUtf16String(m[2]);
      registerMapping(cidHex, uniStr);
    }
  }

  // 2. beginbfrange ... endbfrange
  const bfrangeRegex = /beginbfrange([\s\S]*?)endbfrange/g;
  while ((blockMatch = bfrangeRegex.exec(cmapText)) !== null) {
    const body = blockMatch[1];
    // Forma A: <start> <end> [<u1> <u2> ...]
    const arrayRangeRegex = /<([0-9a-fA-F]+)>\s*<([0-9a-fA-F]+)>\s*\[([^\]]*)\]/g;
    let bodyWithoutArrays = body;
    let mArr: RegExpExecArray | null;
    while ((mArr = arrayRangeRegex.exec(body)) !== null) {
      const startCid = parseInt(mArr[1], 16);
      const endCid = parseInt(mArr[2], 16);
      const padLen = mArr[1].length;
      const destMatches = mArr[3].match(/<([0-9a-fA-F]+)>/g) || [];
      const limit = Math.min(endCid - startCid + 1, destMatches.length, 65536);
      for (let i = 0; i < limit; i++) {
        const cidHex = (startCid + i).toString(16).padStart(padLen, '0');
        const destHex = destMatches[i].slice(1, -1);
        registerMapping(cidHex, hexToUtf16String(destHex));
      }
      bodyWithoutArrays = bodyWithoutArrays.replace(mArr[0], ' ');
    }

    // Forma B: <start> <end> <startUnicode>
    const simpleRangeRegex = /<([0-9a-fA-F]+)>\s*<([0-9a-fA-F]+)>\s*<([0-9a-fA-F]+)>/g;
    let mSimple: RegExpExecArray | null;
    while ((mSimple = simpleRangeRegex.exec(bodyWithoutArrays)) !== null) {
      const startCid = parseInt(mSimple[1], 16);
      const endCid = parseInt(mSimple[2], 16);
      const padLen = mSimple[1].length;
      const startUni = parseInt(mSimple[3], 16);
      const uniPadLen = mSimple[3].length;
      const count = Math.min(endCid - startCid + 1, 65536);
      for (let i = 0; i < count; i++) {
        const cidHex = (startCid + i).toString(16).padStart(padLen, '0');
        const uniHex = (startUni + i).toString(16).padStart(uniPadLen, '0');
        registerMapping(cidHex, hexToUtf16String(uniHex));
      }
    }
  }

  return { cidToUnicode, unicodeToCid, cidBytes: detectedCidBytes };
}

function extractPageFonts(pdf: PDFDocument, page: PDFPage): Map<string, FontCMap> {
  const fonts = new Map<string, FontCMap>();
  const resources = page.node.Resources();
  if (!resources) return fonts;

  const fontDictRaw = resources.lookup(PDFName.of('Font'));
  if (!(fontDictRaw instanceof PDFDict)) return fonts;

  for (const [keyName, val] of fontDictRaw.entries()) {
    const fontKey = keyName.asString().replace(/^\//, '');
    const fontObj = pdf.context.lookup(val);
    if (!(fontObj instanceof PDFDict)) continue;

    const subtypeObj = fontObj.lookup(PDFName.of('Subtype'));
    const subtype = subtypeObj instanceof PDFName ? subtypeObj.asString().replace(/^\//, '') : '';
    const isType0 = subtype === 'Type0';

    const encObj = fontObj.lookup(PDFName.of('Encoding'));
    let encName = '';
    if (encObj instanceof PDFName) {
      encName = encObj.asString().replace(/^\//, '');
    } else if (encObj instanceof PDFDict) {
      const baseEnc = encObj.lookup(PDFName.of('BaseEncoding'));
      if (baseEnc instanceof PDFName) {
        encName = baseEnc.asString().replace(/^\//, '');
      }
    }

    const isWinAnsi =
      encName === 'WinAnsiEncoding' ||
      (!isType0 && encName !== 'Identity-H' && encName !== 'Identity-V');

    let cidToUnicode = new Map<string, string>();
    let unicodeToCid = new Map<string, string>();
    let cidBytes: 1 | 2 = isType0 ? 2 : 1;

    const toUnicodeRef = fontObj.get(PDFName.of('ToUnicode'));
    const toUnicodeObj = toUnicodeRef ? pdf.context.lookup(toUnicodeRef) : undefined;
    if (toUnicodeObj instanceof PDFRawStream) {
      try {
        const decoded = decodePDFRawStream(toUnicodeObj).decode();
        const cmapText = bytesToLatin1(decoded);
        const parsed = parseToUnicodeCMap(cmapText);
        cidToUnicode = parsed.cidToUnicode;
        unicodeToCid = parsed.unicodeToCid;
        cidBytes = isType0 ? 2 : parsed.cidBytes;
      } catch (e) {
        console.warn(`Falha ao decodificar /ToUnicode da fonte ${fontKey}:`, e);
      }
    }

    fonts.set(fontKey, {
      fontKey,
      isType0,
      isWinAnsi,
      cidBytes,
      cidToUnicode,
      unicodeToCid,
    });
  }

  return fonts;
}

function isWhitespace(b: number): boolean {
  return b === 0x00 || b === 0x09 || b === 0x0a || b === 0x0c || b === 0x0d || b === 0x20;
}

function isDelimiter(b: number): boolean {
  return (
    b === 0x28 || // (
    b === 0x29 || // )
    b === 0x3c || // <
    b === 0x3e || // >
    b === 0x5b || // [
    b === 0x5d || // ]
    b === 0x7b || // {
    b === 0x7d || // }
    b === 0x2f || // /
    b === 0x25    // %
  );
}

function parseLiteralString(bytes: Uint8Array, pos: number): { token: Token; nextPos: number } {
  const start = pos;
  pos++; // skip '('
  let depth = 1;
  const out: number[] = [];

  while (pos < bytes.length && depth > 0) {
    const b = bytes[pos];
    if (b === 0x5c) {
      // backslash escape
      pos++;
      if (pos >= bytes.length) break;
      const esc = bytes[pos];
      if (esc === 0x6e) { out.push(0x0a); pos++; } // \n
      else if (esc === 0x72) { out.push(0x0d); pos++; } // \r
      else if (esc === 0x74) { out.push(0x09); pos++; } // \t
      else if (esc === 0x62) { out.push(0x08); pos++; } // \b
      else if (esc === 0x66) { out.push(0x0c); pos++; } // \f
      else if (esc === 0x0d) {
        pos++;
        if (pos < bytes.length && bytes[pos] === 0x0a) pos++;
      } else if (esc === 0x0a) {
        pos++;
      } else if (esc >= 0x30 && esc <= 0x37) {
        // octal \ddd
        let oct = String.fromCharCode(esc);
        pos++;
        for (let k = 0; k < 2 && pos < bytes.length; k++) {
          const d = bytes[pos];
          if (d >= 0x30 && d <= 0x37) {
            oct += String.fromCharCode(d);
            pos++;
          } else {
            break;
          }
        }
        out.push(parseInt(oct, 8) & 0xff);
      } else {
        out.push(esc);
        pos++;
      }
    } else if (b === 0x28) {
      depth++;
      out.push(b);
      pos++;
    } else if (b === 0x29) {
      depth--;
      if (depth > 0) out.push(b);
      pos++;
    } else {
      out.push(b);
      pos++;
    }
  }

  return {
    token: { type: 'string', start, end: pos, bytes: new Uint8Array(out) },
    nextPos: pos,
  };
}

function parseHexString(bytes: Uint8Array, pos: number): { token: Token; nextPos: number } {
  const start = pos;
  pos++; // skip '<'
  let hex = '';
  while (pos < bytes.length) {
    const b = bytes[pos];
    if (b === 0x3e) {
      pos++;
      break;
    }
    if (!isWhitespace(b)) {
      hex += String.fromCharCode(b);
    }
    pos++;
  }
  if (hex.length % 2 === 1) hex += '0';
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16) || 0;
  }
  return {
    token: { type: 'hex', start, end: pos, bytes: out },
    nextPos: pos,
  };
}

function tokenizeContentStream(bytes: Uint8Array): Token[] {
  const tokens: Token[] = [];
  let pos = 0;
  const len = bytes.length;

  const readToken = (): Token | null => {
    while (pos < len) {
      const b = bytes[pos];
      if (isWhitespace(b)) {
        pos++;
        continue;
      }
      if (b === 0x25) {
        // % comment
        while (pos < len && bytes[pos] !== 0x0a && bytes[pos] !== 0x0d) pos++;
        continue;
      }
      break;
    }
    if (pos >= len) return null;

    const b = bytes[pos];

    // Literal string (...)
    if (b === 0x28) {
      const res = parseLiteralString(bytes, pos);
      pos = res.nextPos;
      return res.token;
    }

    // Dict << ... >> or Hex string < ... >
    if (b === 0x3c) {
      if (pos + 1 < len && bytes[pos + 1] === 0x3c) {
        const start = pos;
        pos += 2;
        let depth = 1;
        while (pos < len && depth > 0) {
          if (bytes[pos] === 0x3c && pos + 1 < len && bytes[pos + 1] === 0x3c) {
            depth++;
            pos += 2;
          } else if (bytes[pos] === 0x3e && pos + 1 < len && bytes[pos + 1] === 0x3e) {
            depth--;
            pos += 2;
          } else if (bytes[pos] === 0x28) {
            pos = parseLiteralString(bytes, pos).nextPos;
          } else {
            pos++;
          }
        }
        return { type: 'dict', start, end: pos };
      }
      const res = parseHexString(bytes, pos);
      pos = res.nextPos;
      return res.token;
    }

    // Array [...]
    if (b === 0x5b) {
      const start = pos;
      pos++;
      const items: Token[] = [];
      while (pos < len) {
        while (pos < len && isWhitespace(bytes[pos])) pos++;
        if (pos >= len) break;
        if (bytes[pos] === 0x5d) {
          pos++;
          break;
        }
        const item = readToken();
        if (item) items.push(item);
      }
      return { type: 'array', start, end: pos, items };
    }

    // Name /...
    if (b === 0x2f) {
      const start = pos;
      pos++;
      let name = '';
      while (pos < len && !isWhitespace(bytes[pos]) && !isDelimiter(bytes[pos])) {
        name += String.fromCharCode(bytes[pos]);
        pos++;
      }
      return { type: 'name', start, end: pos, value: name };
    }

    // Unexpected closing delimiters
    if (b === 0x5d || b === 0x3e || b === 0x29 || b === 0x7b || b === 0x7d) {
      const start = pos;
      pos++;
      return { type: 'keyword', start, end: pos, value: String.fromCharCode(b) };
    }

    // Number or Keyword
    const start = pos;
    let word = '';
    while (pos < len && !isWhitespace(bytes[pos]) && !isDelimiter(bytes[pos])) {
      word += String.fromCharCode(bytes[pos]);
      pos++;
    }

    // Inline image BI ... ID <binary> EI
    if (word === 'BI') {
      // Avança até encontrar o operador ID seguido de whitespace e depois EI
      while (pos < len) {
        const t = readToken();
        if (!t) break;
        if (t.type === 'keyword' && t.value === 'ID') {
          if (pos < len && isWhitespace(bytes[pos])) pos++;
          while (pos + 2 < len) {
            if (
              isWhitespace(bytes[pos]) &&
              bytes[pos + 1] === 0x45 && // E
              bytes[pos + 2] === 0x49 && // I
              (pos + 3 >= len || isWhitespace(bytes[pos + 3]) || isDelimiter(bytes[pos + 3]))
            ) {
              pos += 3;
              break;
            }
            pos++;
          }
          break;
        }
      }
      return { type: 'keyword', start, end: pos, value: 'BI' };
    }

    if (/^[+-]?(\d+\.?\d*|\.\d+)$/.test(word)) {
      return { type: 'number', start, end: pos, value: parseFloat(word) };
    }
    return { type: 'keyword', start, end: pos, value: word };
  };

  while (pos < len) {
    const tok = readToken();
    if (!tok) break;
    tokens.push(tok);
  }
  return tokens;
}

type Matrix = [number, number, number, number, number, number];

function multiplyMatrices(m1: Matrix, m2: Matrix): Matrix {
  return [
    m1[0] * m2[0] + m1[1] * m2[2],
    m1[0] * m2[1] + m1[1] * m2[3],
    m1[2] * m2[0] + m1[3] * m2[2],
    m1[2] * m2[1] + m1[3] * m2[3],
    m1[4] * m2[0] + m1[5] * m2[2] + m2[4],
    m1[4] * m2[1] + m1[5] * m2[3] + m2[5],
  ];
}

function decodeGlyphBytes(bytes: Uint8Array, font: FontCMap | undefined): string {
  if (!font) {
    let out = '';
    for (let i = 0; i < bytes.length; i++) out += winAnsiByteToChar(bytes[i]);
    return out;
  }

  if (font.cidToUnicode.size > 0) {
    const step = font.cidBytes;
    let out = '';
    for (let i = 0; i < bytes.length; i += step) {
      const slice = bytes.subarray(i, Math.min(i + step, bytes.length));
      const hex = bytesToHexUpper(slice);
      const mapped = font.cidToUnicode.get(hex);
      if (mapped !== undefined) {
        out += mapped;
      } else if (step === 1 && font.isWinAnsi) {
        out += winAnsiByteToChar(slice[0]);
      }
    }
    return out;
  }

  if (font.isWinAnsi) {
    let out = '';
    for (let i = 0; i < bytes.length; i++) {
      out += winAnsiByteToChar(bytes[i]);
    }
    return out;
  }

  return '';
}

function extractTextRuns(
  tokens: Token[],
  streamIndex: number,
  fonts: Map<string, FontCMap>
): TextRun[] {
  const runs: TextRun[] = [];
  const operandStack: Token[] = [];

  const ctmStack: Matrix[] = [];
  let ctm: Matrix = [1, 0, 0, 1, 0, 0];
  let textMatrix: Matrix = [1, 0, 0, 1, 0, 0];
  let textLineMatrix: Matrix = [1, 0, 0, 1, 0, 0];
  let textLeading = 0;
  let currentFontKey = '';
  let currentFontSize = 12;

  const getPos = (): { x: number; y: number } => {
    const tx = textMatrix[4];
    const ty = textMatrix[5];
    return {
      x: ctm[0] * tx + ctm[2] * ty + ctm[4],
      y: ctm[1] * tx + ctm[3] * ty + ctm[5],
    };
  };

  for (const tok of tokens) {
    if (tok.type !== 'keyword') {
      operandStack.push(tok);
      continue;
    }

    const op = tok.value;

    if (op === 'q') {
      ctmStack.push([...ctm]);
    } else if (op === 'Q') {
      const prev = ctmStack.pop();
      if (prev) ctm = prev;
    } else if (op === 'cm' && operandStack.length >= 6) {
      const f = operandStack[operandStack.length - 1];
      const e = operandStack[operandStack.length - 2];
      const d = operandStack[operandStack.length - 3];
      const c = operandStack[operandStack.length - 4];
      const b = operandStack[operandStack.length - 5];
      const a = operandStack[operandStack.length - 6];
      if (
        a.type === 'number' && b.type === 'number' && c.type === 'number' &&
        d.type === 'number' && e.type === 'number' && f.type === 'number'
      ) {
        ctm = multiplyMatrices([a.value, b.value, c.value, d.value, e.value, f.value], ctm);
      }
    } else if (op === 'BT') {
      textMatrix = [1, 0, 0, 1, 0, 0];
      textLineMatrix = [1, 0, 0, 1, 0, 0];
    } else if (op === 'ET') {
      // end text block
    } else if (op === 'Tf' && operandStack.length >= 2) {
      const sizeTok = operandStack[operandStack.length - 1];
      const fontTok = operandStack[operandStack.length - 2];
      if (fontTok.type === 'name') currentFontKey = fontTok.value;
      if (sizeTok.type === 'number') currentFontSize = sizeTok.value;
    } else if (op === 'TL' && operandStack.length >= 1) {
      const tlTok = operandStack[operandStack.length - 1];
      if (tlTok.type === 'number') textLeading = tlTok.value;
    } else if (op === 'Tm' && operandStack.length >= 6) {
      const f = operandStack[operandStack.length - 1];
      const e = operandStack[operandStack.length - 2];
      const d = operandStack[operandStack.length - 3];
      const c = operandStack[operandStack.length - 4];
      const b = operandStack[operandStack.length - 5];
      const a = operandStack[operandStack.length - 6];
      if (
        a.type === 'number' && b.type === 'number' && c.type === 'number' &&
        d.type === 'number' && e.type === 'number' && f.type === 'number'
      ) {
        textMatrix = [a.value, b.value, c.value, d.value, e.value, f.value];
        textLineMatrix = [...textMatrix];
      }
    } else if ((op === 'Td' || op === 'TD') && operandStack.length >= 2) {
      const ty = operandStack[operandStack.length - 1];
      const tx = operandStack[operandStack.length - 2];
      if (tx.type === 'number' && ty.type === 'number') {
        if (op === 'TD') textLeading = -ty.value;
        textLineMatrix = multiplyMatrices([1, 0, 0, 1, tx.value, ty.value], textLineMatrix);
        textMatrix = [...textLineMatrix];
      }
    } else if (op === 'T*') {
      textLineMatrix = multiplyMatrices([1, 0, 0, 1, 0, -textLeading], textLineMatrix);
      textMatrix = [...textLineMatrix];
    } else if ((op === 'Tj' || op === "'") && operandStack.length >= 1) {
      if (op === "'") {
        textLineMatrix = multiplyMatrices([1, 0, 0, 1, 0, -textLeading], textLineMatrix);
        textMatrix = [...textLineMatrix];
      }
      const strTok = operandStack[operandStack.length - 1];
      if (strTok.type === 'string' || strTok.type === 'hex') {
        const font = fonts.get(currentFontKey);
        const decoded = decodeGlyphBytes(strTok.bytes, font);
        const pos = getPos();
        runs.push({
          streamIndex,
          replaceStart: strTok.start,
          replaceEnd: tok.end,
          operator: 'Tj',
          fontKey: currentFontKey,
          fontSize: currentFontSize,
          x: pos.x,
          y: pos.y,
          decodedText: decoded,
          decodedWithSpaces: decoded,
        });
      }
    } else if (op === 'TJ' && operandStack.length >= 1) {
      const arrTok = operandStack[operandStack.length - 1];
      if (arrTok.type === 'array') {
        const font = fonts.get(currentFontKey);
        let decoded = '';
        let decodedWithSpaces = '';
        for (const item of arrTok.items) {
          if (item.type === 'string' || item.type === 'hex') {
            const part = decodeGlyphBytes(item.bytes, font);
            decoded += part;
            decodedWithSpaces += part;
          } else if (item.type === 'number' && item.value < -120) {
            if (decodedWithSpaces.length > 0 && !decodedWithSpaces.endsWith(' ')) {
              decodedWithSpaces += ' ';
            }
          }
        }
        const pos = getPos();
        runs.push({
          streamIndex,
          replaceStart: arrTok.start,
          replaceEnd: tok.end,
          operator: 'TJ',
          fontKey: currentFontKey,
          fontSize: currentFontSize,
          x: pos.x,
          y: pos.y,
          decodedText: decoded,
          decodedWithSpaces,
        });
      }
    }

    operandStack.length = 0;
  }

  return runs;
}

function encodeNewTextForFont(newText: string, font: FontCMap): string | null {
  if (font.unicodeToCid.size > 0) {
    const hasSpaceCid = font.unicodeToCid.has(' ');
    const segments: string[] = [];
    let currentHex = '';

    for (const ch of newText) {
      const cidHex = font.unicodeToCid.get(ch);
      if (cidHex !== undefined) {
        currentHex += cidHex;
      } else if (ch === ' ' && !hasSpaceCid) {
        if (currentHex) {
          segments.push(`<${currentHex}>`);
          currentHex = '';
        }
        segments.push('-280');
      } else if (font.isWinAnsi && UNICODE_TO_WINANSI.has(ch)) {
        const b = UNICODE_TO_WINANSI.get(ch)!;
        const padLen = font.cidBytes * 2;
        currentHex += b.toString(16).padStart(padLen, '0').toUpperCase();
      } else {
        return null; // Caractere inexistente no subset
      }
    }

    if (currentHex) {
      segments.push(`<${currentHex}>`);
    }

    if (segments.length === 0) {
      return '<> Tj';
    }
    if (segments.length === 1 && segments[0].startsWith('<')) {
      return `${segments[0]} Tj`;
    }
    return `[${segments.join(' ')}] TJ`;
  }

  if (font.isWinAnsi) {
    let hex = '';
    for (const ch of newText) {
      const b = UNICODE_TO_WINANSI.get(ch);
      if (b === undefined) return null;
      hex += b.toString(16).padStart(2, '0').toUpperCase();
    }
    return `<${hex}> Tj`;
  }

  return null;
}

function applyBytePatches(original: Uint8Array, patches: BytePatch[]): Uint8Array {
  if (patches.length === 0) return original;
  const sorted = [...patches].sort((a, b) => a.start - b.start);

  let totalLen = original.length;
  for (const p of sorted) {
    totalLen += p.replacement.length - (p.end - p.start);
  }

  const out = new Uint8Array(totalLen);
  let readPos = 0;
  let writePos = 0;

  for (const p of sorted) {
    if (p.start < readPos) continue; // evita sobreposição
    const prefixLen = p.start - readPos;
    if (prefixLen > 0) {
      out.set(original.subarray(readPos, p.start), writePos);
      writePos += prefixLen;
    }
    if (p.replacement.length > 0) {
      out.set(p.replacement, writePos);
      writePos += p.replacement.length;
    }
    readPos = p.end;
  }

  if (readPos < original.length) {
    out.set(original.subarray(readPos), writePos);
  }

  return out;
}

export class PdfVectorPatchService {
  /**
   * Tenta aplicar edições de texto diretamente no content stream da página
   * preservando a fonte original embutida.
   * Retorna os requests atendidos e os maskRectIds que devem ser omitidos.
   */
  static patchPage(
    pdf: PDFDocument,
    page: PDFPage,
    requests: VectorPatchRequest[]
  ): VectorPatchResult {
    const patchedRequests = new Set<VectorPatchRequest>();
    const patchedMaskIds = new Set<string>();

    if (requests.length === 0) {
      return { patchedRequests, patchedMaskIds };
    }

    const fonts = extractPageFonts(pdf, page);
    if (fonts.size === 0) {
      return { patchedRequests, patchedMaskIds };
    }

    const contentsVal = page.node.get(PDFName.of('Contents'));
    if (!contentsVal) {
      return { patchedRequests, patchedMaskIds };
    }

    interface StreamEntry {
      ref?: PDFRef;
      bytes: Uint8Array;
    }
    const streamEntries: StreamEntry[] = [];

    const resolvedContents = pdf.context.lookup(contentsVal);
    if (resolvedContents instanceof PDFRawStream) {
      streamEntries.push({
        ref: contentsVal instanceof PDFRef ? contentsVal : undefined,
        bytes: decodePDFRawStream(resolvedContents).decode(),
      });
    } else if (resolvedContents instanceof PDFArray) {
      for (let i = 0; i < resolvedContents.size(); i++) {
        const item = resolvedContents.get(i);
        const resolvedItem = pdf.context.lookup(item);
        if (resolvedItem instanceof PDFRawStream) {
          streamEntries.push({
            ref: item instanceof PDFRef ? item : undefined,
            bytes: decodePDFRawStream(resolvedItem).decode(),
          });
        }
      }
    }

    if (streamEntries.length === 0) {
      return { patchedRequests, patchedMaskIds };
    }

    const allRuns: TextRun[] = [];
    for (let i = 0; i < streamEntries.length; i++) {
      const tokens = tokenizeContentStream(streamEntries[i].bytes);
      const runs = extractTextRuns(tokens, i, fonts);
      allRuns.push(...runs);
    }

    if (allRuns.length === 0) {
      return { patchedRequests, patchedMaskIds };
    }

    const usedRuns = new Set<TextRun>();
    const patchesByStream = new Map<number, BytePatch[]>();

    const addPatch = (streamIndex: number, start: number, end: number, asciiReplacement: string) => {
      let list = patchesByStream.get(streamIndex);
      if (!list) {
        list = [];
        patchesByStream.set(streamIndex, list);
      }
      list.push({ start, end, replacement: asciiToBytes(asciiReplacement) });
    };

    for (const req of requests) {
      // Se o usuário arrastou a caixa de texto para longe da posição original, usa fallback
      if (Math.abs(req.newX - req.origX) > 8 || Math.abs(req.newY - req.origY) > 8) {
        continue;
      }

      const targetNorm = normalizeWhitespace(req.originalText);
      if (!targetNorm) continue;

      // 1. Tenta casar com um único TextRun
      let bestSingle: TextRun | null = null;
      let bestDist = Infinity;

      for (const run of allRuns) {
        if (usedRuns.has(run)) continue;
        if (Math.abs(run.y - req.origY) > 12) continue;

        const normA = normalizeWhitespace(run.decodedText);
        const normB = normalizeWhitespace(run.decodedWithSpaces);
        if (normA === targetNorm || normB === targetNorm) {
          const dist = Math.hypot(run.x - req.origX, run.y - req.origY);
          if (dist < bestDist) {
            bestDist = dist;
            bestSingle = run;
          }
        }
      }

      if (bestSingle && bestDist <= 60) {
        const font = fonts.get(bestSingle.fontKey);
        if (!font) continue;
        const encodedOp = encodeNewTextForFont(req.newText, font);
        if (!encodedOp) continue;

        usedRuns.add(bestSingle);
        addPatch(bestSingle.streamIndex, bestSingle.replaceStart, bestSingle.replaceEnd, encodedOp);
        patchedRequests.add(req);
        if (req.maskRectId) patchedMaskIds.add(req.maskRectId);
        continue;
      }

      // 2. Tenta casar com múltiplos TextRuns contíguos na mesma linha
      const lineRuns = allRuns
        .filter(r => !usedRuns.has(r) && Math.abs(r.y - req.origY) <= 10)
        .sort((a, b) => a.x - b.x);

      let matchedSlice: TextRun[] | null = null;
      for (let i = 0; i < lineRuns.length && !matchedSlice; i++) {
        let combined = '';
        let combinedSpaced = '';
        for (let j = i; j < lineRuns.length; j++) {
          const r = lineRuns[j];
          combined += r.decodedText;
          combinedSpaced += (combinedSpaced && r.decodedWithSpaces ? ' ' : '') + r.decodedWithSpaces;

          const normC = normalizeWhitespace(combined);
          const normS = normalizeWhitespace(combinedSpaced);
          if (normC === targetNorm || normS === targetNorm) {
            if (Math.abs(lineRuns[i].x - req.origX) <= 60) {
              matchedSlice = lineRuns.slice(i, j + 1);
            }
            break;
          }
          if (normC.length > targetNorm.length + 10) break;
        }
      }

      if (matchedSlice && matchedSlice.length > 0) {
        const primary = matchedSlice[0];
        const font = fonts.get(primary.fontKey);
        if (!font) continue;
        const encodedOp = encodeNewTextForFont(req.newText, font);
        if (!encodedOp) continue;

        usedRuns.add(primary);
        addPatch(primary.streamIndex, primary.replaceStart, primary.replaceEnd, encodedOp);
        for (let k = 1; k < matchedSlice.length; k++) {
          const extra = matchedSlice[k];
          usedRuns.add(extra);
          addPatch(extra.streamIndex, extra.replaceStart, extra.replaceEnd, '<> Tj');
        }
        patchedRequests.add(req);
        if (req.maskRectId) patchedMaskIds.add(req.maskRectId);
      }
    }

    // Aplica os patches nos streams modificados e recompacta
    for (const [streamIdx, patches] of patchesByStream.entries()) {
      const entry = streamEntries[streamIdx];
      const patchedBytes = applyBytePatches(entry.bytes, patches);
      const compressed = pdf.context.flateStream(patchedBytes);
      if (entry.ref) {
        pdf.context.assign(entry.ref, compressed);
      } else if (streamEntries.length === 1) {
        page.node.set(PDFName.of('Contents'), pdf.context.register(compressed));
      }
    }

    return { patchedRequests, patchedMaskIds };
  }
}
