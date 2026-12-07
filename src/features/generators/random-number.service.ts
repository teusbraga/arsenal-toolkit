export interface RandomRangeConfig {
  qty: number;
  min: number;
  max: number;
}

export interface RandomPreset {
  id: string;
  name: string;
  group: 'custom' | 'br' | 'pt-eu' | 'us';
  hint: string;
  main: RandomRangeConfig;
  extra?: RandomRangeConfig & { label: string };
  unique: boolean;
  sort: boolean;
  padZero: boolean;
}

export interface GenerateRandomSetsInput {
  main: RandomRangeConfig;
  extra?: RandomRangeConfig & { enabled: boolean; label?: string };
  setsCount: number;
  unique: boolean;
  sort: boolean;
  padZero: boolean;
}

export interface GeneratedSet {
  main: string[];
  extra: string[];
}

export type GenerateRandomSetsResult =
  | { ok: true; sets: GeneratedSet[]; formattedLines: string[] }
  | { ok: false; error: string };

const MAX_RANGE_SPAN = 1_000_000_000;
const MAX_QTY_PER_RANGE = 100;
const MAX_SETS = 10;
const FISHER_YATES_THRESHOLD = 10_000;

export const RANDOM_PRESETS: RandomPreset[] = [
  {
    id: 'custom',
    name: 'Personalizado (Livre)',
    group: 'custom',
    hint: 'Defina qualquer intervalo e quantidade manualmente.',
    main: { qty: 1, min: 1, max: 100 },
    unique: true,
    sort: true,
    padZero: false,
  },
  // Brasil
  {
    id: 'mega-sena',
    name: 'Mega-Sena (6 de 01–60)',
    group: 'br',
    hint: 'Brasil • 6 números entre 01 e 60',
    main: { qty: 6, min: 1, max: 60 },
    unique: true,
    sort: true,
    padZero: true,
  },
  {
    id: 'lotofacil',
    name: 'Lotofácil (15 de 01–25)',
    group: 'br',
    hint: 'Brasil • 15 números entre 01 e 25',
    main: { qty: 15, min: 1, max: 25 },
    unique: true,
    sort: true,
    padZero: true,
  },
  {
    id: 'quina',
    name: 'Quina (5 de 01–80)',
    group: 'br',
    hint: 'Brasil • 5 números entre 01 e 80',
    main: { qty: 5, min: 1, max: 80 },
    unique: true,
    sort: true,
    padZero: true,
  },
  {
    id: 'lotomania',
    name: 'Lotomania (50 de 00–99)',
    group: 'br',
    hint: 'Brasil • 50 números entre 00 e 99',
    main: { qty: 50, min: 0, max: 99 },
    unique: true,
    sort: true,
    padZero: true,
  },
  {
    id: 'dupla-sena',
    name: 'Dupla Sena (6 de 01–50)',
    group: 'br',
    hint: 'Brasil • 6 números entre 01 e 50',
    main: { qty: 6, min: 1, max: 50 },
    unique: true,
    sort: true,
    padZero: true,
  },
  {
    id: 'mais-milionaria',
    name: '+Milionária (6 de 01–50 + 2 de 1–6)',
    group: 'br',
    hint: 'Brasil • 6 dezenas (01–50) + 2 extras (1–6)',
    main: { qty: 6, min: 1, max: 50 },
    extra: { qty: 2, min: 1, max: 6, label: 'Trevos' },
    unique: true,
    sort: true,
    padZero: true,
  },
  {
    id: 'dia-de-sorte',
    name: 'Dia de Sorte (7 de 01–31 + 1 de 1–12)',
    group: 'br',
    hint: 'Brasil • 7 números (01–31) + 1 extra (1–12)',
    main: { qty: 7, min: 1, max: 31 },
    extra: { qty: 1, min: 1, max: 12, label: 'Mês' },
    unique: true,
    sort: true,
    padZero: true,
  },
  // Portugal & Europa
  {
    id: 'euromilhoes',
    name: 'Euromilhões (5 de 01–50 + 2 de 01–12)',
    group: 'pt-eu',
    hint: 'Portugal / Europa • 5 números (01–50) + 2 estrelas (01–12)',
    main: { qty: 5, min: 1, max: 50 },
    extra: { qty: 2, min: 1, max: 12, label: 'Estrelas' },
    unique: true,
    sort: true,
    padZero: true,
  },
  {
    id: 'totoloto',
    name: 'Totoloto PT (5 de 01–49 + 1 de 01–13)',
    group: 'pt-eu',
    hint: 'Portugal • 5 números (01–49) + 1 número da sorte (01–13)',
    main: { qty: 5, min: 1, max: 49 },
    extra: { qty: 1, min: 1, max: 13, label: 'N.º da Sorte' },
    unique: true,
    sort: true,
    padZero: true,
  },
  {
    id: 'eurodreams',
    name: 'EuroDreams (6 de 01–40 + 1 de 1–5)',
    group: 'pt-eu',
    hint: 'Portugal / Europa • 6 números (01–40) + 1 número de sonho (1–5)',
    main: { qty: 6, min: 1, max: 40 },
    extra: { qty: 1, min: 1, max: 5, label: 'Sonho' },
    unique: true,
    sort: true,
    padZero: true,
  },
  {
    id: 'eurojackpot',
    name: 'Eurojackpot (5 de 01–50 + 2 de 01–12)',
    group: 'pt-eu',
    hint: 'Europa • 5 números (01–50) + 2 EuroNumbers (01–12)',
    main: { qty: 5, min: 1, max: 50 },
    extra: { qty: 2, min: 1, max: 12, label: 'Euro' },
    unique: true,
    sort: true,
    padZero: true,
  },
  // Estados Unidos
  {
    id: 'powerball',
    name: 'Powerball (5 de 01–69 + 1 de 01–26)',
    group: 'us',
    hint: 'EUA • 5 números (01–69) + 1 Powerball (01–26)',
    main: { qty: 5, min: 1, max: 69 },
    extra: { qty: 1, min: 1, max: 26, label: 'Powerball' },
    unique: true,
    sort: true,
    padZero: true,
  },
  {
    id: 'mega-millions',
    name: 'Mega Millions (5 de 01–70 + 1 de 01–24)',
    group: 'us',
    hint: 'EUA • 5 números (01–70) + 1 Mega Ball (01–24)',
    main: { qty: 5, min: 1, max: 70 },
    extra: { qty: 1, min: 1, max: 24, label: 'Mega Ball' },
    unique: true,
    sort: true,
    padZero: true,
  },
];

/**
 * Generates a uniform integer in [min, max] using crypto.getRandomValues and rejection sampling.
 */
export function getCryptoRandomInt(min: number, max: number): number {
  const span = max - min + 1;
  if (span <= 1) return min;

  const uint32Max = 0x100000000;
  const maxValid = Math.floor(uint32Max / span) * span;
  const buf = new Uint32Array(1);

  while (true) {
    crypto.getRandomValues(buf);
    if (buf[0] < maxValid) {
      return min + (buf[0] % span);
    }
  }
}

function validateRange(range: RandomRangeConfig, label: string, unique: boolean): string | null {
  if (!Number.isInteger(range.qty) || !Number.isInteger(range.min) || !Number.isInteger(range.max)) {
    return `${label}: use apenas números inteiros.`;
  }
  if (range.qty < 1 || range.qty > MAX_QTY_PER_RANGE) {
    return `${label}: quantidade deve ficar entre 1 e ${MAX_QTY_PER_RANGE}.`;
  }
  if (range.min > range.max) {
    return `${label}: o mínimo não pode ser maior que o máximo.`;
  }

  const span = range.max - range.min + 1;
  if (span > MAX_RANGE_SPAN) {
    return `${label}: intervalo máximo suportado é de ${MAX_RANGE_SPAN.toLocaleString('pt-BR')} números.`;
  }
  if (unique && range.qty > span) {
    return `${label}: impossível sortear ${range.qty} números únicos em um intervalo de ${span}.`;
  }
  return null;
}

function drawFromRange(range: RandomRangeConfig, unique: boolean, sort: boolean): number[] {
  const span = range.max - range.min + 1;
  let values: number[];

  if (!unique) {
    values = Array.from({ length: range.qty }, () => getCryptoRandomInt(range.min, range.max));
  } else if (span <= FISHER_YATES_THRESHOLD) {
    const pool = Array.from({ length: span }, (_, i) => range.min + i);
    for (let i = 0; i < range.qty; i++) {
      const swapIdx = getCryptoRandomInt(i, span - 1);
      const temp = pool[i];
      pool[i] = pool[swapIdx];
      pool[swapIdx] = temp;
    }
    values = pool.slice(0, range.qty);
  } else {
    const picked = new Set<number>();
    while (picked.size < range.qty) {
      picked.add(getCryptoRandomInt(range.min, range.max));
    }
    values = Array.from(picked);
  }

  if (sort) {
    values.sort((a, b) => a - b);
  }
  return values;
}

function formatNumber(val: number, max: number, padZero: boolean): string {
  if (!padZero || val < 0) return String(val);
  const width = Math.max(2, String(Math.abs(max)).length);
  return String(val).padStart(width, '0');
}

/**
 * Validates ranges and generates 1..10 formatted random number combinations.
 */
export function generateRandomSets(input: GenerateRandomSetsInput): GenerateRandomSetsResult {
  const mainError = validateRange(input.main, 'Faixa principal', input.unique);
  if (mainError) return { ok: false, error: mainError };

  const extraEnabled = Boolean(input.extra?.enabled);
  if (extraEnabled && input.extra) {
    const extraError = validateRange(input.extra, 'Faixa extra', input.unique);
    if (extraError) return { ok: false, error: extraError };
  }

  const setsCount = Math.min(MAX_SETS, Math.max(1, Math.floor(input.setsCount || 1)));
  const sets: GeneratedSet[] = [];
  const formattedLines: string[] = [];

  for (let i = 0; i < setsCount; i++) {
    const mainNums = drawFromRange(input.main, input.unique, input.sort)
      .map((n) => formatNumber(n, input.main.max, input.padZero));

    const extraNums = extraEnabled && input.extra
      ? drawFromRange(input.extra, input.unique, input.sort)
          .map((n) => formatNumber(n, input.extra!.max, input.padZero))
      : [];

    sets.push({ main: mainNums, extra: extraNums });

    const mainText = mainNums.join(' - ');
    formattedLines.push(extraNums.length > 0 ? `${mainText}  +  ${extraNums.join(' - ')}` : mainText);
  }

  return { ok: true, sets, formattedLines };
}
