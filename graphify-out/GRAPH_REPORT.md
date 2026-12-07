# Graph Report - BP tools  (2026-12-07)

## Corpus Check
- 104 files · ~128,811 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: .css 5, (none) 1)

## Summary
- 776 nodes · 1928 edges · 55 communities (46 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 66 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6dc0aa21`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Core App State & Text-to-PDF
- initRouter
- Hybrid Box Detector Engine
- PDF Merge, Compress & Image-to-PDF
- File Analyzer & Checksum
- PDF to DWG CAD Converter
- Excel Formula & Sheet Engine
- Vector PDF Editor
- main.ts
- Image Compression & Conversion
- Excel to PDF Renderer
- DWG to PDF Converter
- pdf-vector-patch.service.ts
- History Storage Adapter
- DevDependencies & TypeScript Config
- TypeScript Compiler Options
- Hybrid DOCX Bounding Box Service
- Office Service Dependencies
- dependencies
- Hybrid PPTX Box Detection
- PDF Visual & Text Diff
- showToast
- PNG Icon Generator Script
- Word to PDF Converter
- renderFileChecksum
- Aggressive PPTX Conversion Engine
- Color Palette & Contrast Tools
- renderImageCompress
- renderGeneratorsView
- renderPdfCompress
- renderPdfToExcel
- renderImageConvert
- PDF Password Unlocker
- Text Manipulation & Diff Tools
- Vercel Deployment Configuration
- NPM Build & Dev Scripts
- App Icon 512px Branding
- renderDevTools
- renderFitnessCalculator
- App Icon 192px Branding
- Maskable PWA Icon Branding
- BP Tools Brand Logo
- renderFractionsCalculator
- renderCurrencyConverter
- renderUtilitariosView
- Unit Converter
- PDF to Text Extractor
- renderPdfToWord
- renderGraphPlotter
- PWA HTML Entry Point
- Favicon SVG Branding
- Office Service Checkpoint Stub
- renderImageThumbnails
- renderDwgToPdf

## God Nodes (most connected - your core abstractions)
1. `bindToolHeader()` - 109 edges
2. `showToast()` - 85 edges
3. `HistoryManager` - 58 edges
4. `initRouter()` - 58 edges
5. `handleRoute()` - 57 edges
6. `historyManager` - 52 edges
7. `Store` - 44 edges
8. `store` - 33 edges
9. `PdfService` - 30 edges
10. `renderPdfEdit()` - 22 edges

## Surprising Connections (you probably didn't know these)
- `AGRESSIVE_ENGINE_PPTX.ts` --conceptually_related_to--> `Extrator de PDF para Office (Motor Agressivo)`  [INFERRED]
  _CHECKPOINTS/checkpoint_v1_hybrid_boxes/README.md → TODO_BUGS.md
- `Async Font Resolution (getOperatorList + commonObjs.get)` --conceptually_related_to--> `Locally Injected Images Detection Bug`  [INFERRED]
  _CHECKPOINTS/checkpoint_v2_colors_fonts/README.md → TODO_BUGS.md
- `handleFile()` --calls--> `showToast()`  [EXTRACTED]
  src/features/pdf/dwg-to-pdf.view.ts → src/components/Toast.ts
- `initRouter()` --calls--> `renderGeneratorsView()`  [EXTRACTED]
  src/app/router.ts → src/features/generators/generators.view.ts
- `handleRoute()` --calls--> `renderGeneratorsView()`  [EXTRACTED]
  src/app/router.ts → src/features/generators/generators.view.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Vector PDF Editing Architecture** — plano_edicao_vetorial_pdf_motor_substituicao_vetorial, src_features_pdf_pdf_vector_patch_service, src_features_pdf_pdf_edit_view, src_features_pdf_pdf_service [EXTRACTED 1.00]
- **Web-to-PDF Compiler Flow** — plano_text_to_pdf_compilador_web_mvp, plano_text_to_pdf_smart_paste_engine, plano_text_to_pdf_native_print_export, src_features_pdf_text_to_pdf_view [EXTRACTED 1.00]
- **Hybrid Office Extraction Pipeline** — _checkpoints_checkpoint_v1_hybrid_boxes_readme_motor_hibrido_caixas_moveis, _checkpoints_checkpoint_v1_hybrid_boxes_readme_hybrid_office_service, _checkpoints_checkpoint_v1_hybrid_boxes_readme_box_detector, _checkpoints_checkpoint_v1_hybrid_boxes_readme_office_service [INFERRED 0.85]

## Communities (55 total, 9 thin omitted)

### Community 0 - "Core App State & Text-to-PDF"
Cohesion: 0.10
Nodes (23): pdfjs-dist, sortablejs, Listener, parseStoredArray(), Store, store, ToastType, bindToolHeader() (+15 more)

### Community 1 - "initRouter"
Cohesion: 0.09
Nodes (21): getCategoryIcon(), initRouter(), handleRoute(), renderFavoritesView(), renderBasicCalculator(), renderEquationsCalculator(), renderMatricesCalculator(), renderPercentageCalculator() (+13 more)

### Community 2 - "Hybrid Box Detector Engine"
Cohesion: 0.10
Nodes (13): BoundingBox, detectVisualBoundingBoxes(), areColorsClose(), CroppedGraphicBox, HybridOfficeService, normalizeFontName(), RichTextItem, sampleTextColor() (+5 more)

### Community 3 - "PDF Merge, Compress & Image-to-PDF"
Cohesion: 0.08
Nodes (19): renderImageToPdf(), handleFiles(), renderGrid(), updateExecuteButton(), renderPdfExtract(), handleFile(), renderGrid(), updateExecuteButton() (+11 more)

### Community 4 - "File Analyzer & Checksum"
Cohesion: 0.13
Nodes (14): RFC-1321, renderFileAnalyzer(), escapeHtml(), handleFile(), renderHexDump(), FileHashes, FilesService, bitRotateLeft() (+6 more)

### Community 5 - "PDF to DWG CAD Converter"
Cohesion: 0.14
Nodes (20): appendUniquePoint(), applyMatrix(), CadUnit, CadVersion, distSq(), DrawOPS, encodeDrawing(), GraphicsState (+12 more)

### Community 6 - "Excel Formula & Sheet Engine"
Cohesion: 0.16
Nodes (13): RFC-4180, CellData, ExcelService, SheetGrid, renderMiniExcel(), commitCellValue(), recalculateGrid(), renderTable() (+5 more)

### Community 7 - "Vector PDF Editor"
Cohesion: 0.14
Nodes (21): NativeTextLine, NativeTextLine, normalizeFontName(), renderPdfEdit(), convertTextToEditable(), fitWrapperToViewport(), getDisplayHeight(), handleFile() (+13 more)

### Community 8 - "main.ts"
Cohesion: 0.06
Nodes (34): Compilador Web (Ctrl+C -> Ctrl+V = PDF) MVP, historyManager, AppState, CATEGORIES_LIST, ToolItem, TOOLS_LIST, renderAdSlot(), getActiveSection() (+26 more)

### Community 9 - "Image Compression & Conversion"
Cohesion: 0.29
Nodes (5): ImageProcessOptions, ImageService, ThumbnailOptions, PresetItem, PRESETS

### Community 11 - "DWG to PDF Converter"
Cohesion: 0.21
Nodes (13): cloneEntityForPlot(), DwgInspectInfo, DwgToPdfOptions, DwgToPdfResult, DwgToPdfService, isDwgMagic(), isWhiteOrAdaptiveColor(), PAPER_DIMENSIONS (+5 more)

### Community 12 - "pdf-vector-patch.service.ts"
Cohesion: 0.06
Nodes (40): AGRESSIVE_ENGINE_PPTX.ts, box-detector.ts, hybrid-office.service.ts, pdf-to-pptx.view.ts, pdf-to-word.view.ts, Async Font Resolution (getOperatorList + commonObjs.get), Checkpoint v2.0 - Cores Reais e Fontes Nativas, pdfjsLib.getDocument (+32 more)

### Community 13 - "History Storage Adapter"
Cohesion: 0.18
Nodes (3): LocalStorageHistoryAdapter, HistoryRecord, IHistoryRepository

### Community 14 - "DevDependencies & TypeScript Config"
Cohesion: 0.16
Nodes (15): devDependencies, @types/pdfjs-dist@^2.10.377, @types/sortablejs@^1.15.9, typescript@^5.7.3, vite@^6.2.0, vite-plugin-pwa@^0.21.1, name, private (+7 more)

### Community 15 - "TypeScript Compiler Options"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, isolatedModules, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 16 - "Hybrid DOCX Bounding Box Service"
Cohesion: 0.12
Nodes (9): BoundingBox, detectVisualBoundingBoxes(), CroppedGraphicBox, HybridOfficeService, OfficeService, renderPdfToPptx(), renderPdfToWord(), handleFile() (+1 more)

### Community 17 - "Office Service Dependencies"
Cohesion: 0.21
Nodes (10): DocxBlock, DocxBlock, docx@^9.8.1, jszip@^3.10.2, pdf-lib@^1.17.1, xlsx@^0.18.5, docx, jszip (+2 more)

### Community 18 - "dependencies"
Cohesion: 0.15
Nodes (13): dependencies, html2canvas@^1.4.1, nasjidwg@^0.19.0, pdfjs-dist@^6.3.289, @pdfsmaller/pdf-encrypt@^1.2.0, sortablejs@^1.15.7, @vercel/analytics@^2.0.1, workbox-window@^7.3.0 (+5 more)

### Community 19 - "Hybrid PPTX Box Detection"
Cohesion: 0.24
Nodes (8): BoundingBox, detectVisualBoundingBoxes(), areColorsClose(), CroppedGraphicBox, HybridOfficeService, normalizeFontName(), RichTextItem, sampleTextColor()

### Community 20 - "PDF Visual & Text Diff"
Cohesion: 0.24
Nodes (13): renderPdfCompare(), buildDiffTokens(), checkReady(), computeLCS(), computeTextDiff(), computeVisualDiff(), copyToCanvas(), escapeHtml() (+5 more)

### Community 21 - "showToast"
Cohesion: 0.13
Nodes (21): showToast(), renderImageBase64(), handleFile(), renderImageResize(), handleFile(), renderExcelToPdf(), handleFile(), renderSheetPreview() (+13 more)

### Community 22 - "PNG Icon Generator Script"
Cohesion: 0.20
Nodes (8): crc32(), crcTable, createChunk(), createPng(), fs, iconsDir, path, zlib

### Community 23 - "Word to PDF Converter"
Cohesion: 0.29
Nodes (8): docx-preview@^0.4.1, docx-preview, cleanWinAnsi(), DocxConversionResult, hexToRgb(), normalizeFontFamily(), parseCssColor(), WordToPdfService

### Community 24 - "renderFileChecksum"
Cohesion: 0.60
Nodes (6): renderFileChecksum(), checkVerification(), handleFile(), highlightCard(), resetCardHighlights(), showFeedback()

### Community 25 - "Aggressive PPTX Conversion Engine"
Cohesion: 0.24
Nodes (4): AggressiveEnginePptx, AggressiveEnginePptx, pptxgenjs@^4.0.1, pptxgenjs

### Community 26 - "Color Palette & Contrast Tools"
Cohesion: 0.31
Nodes (7): getLuminance(), hexToRgb(), renderColorsView(), updateColorValues(), updateContrast(), rgbToHex(), rgbToHsl()

### Community 27 - "renderImageCompress"
Cohesion: 1.00
Nodes (4): formatBytes(), renderImageCompress(), handleFile(), triggerCompression()

### Community 28 - "renderGeneratorsView"
Cohesion: 0.12
Nodes (18): drawQrCodeOnCanvas(), renderGeneratorsView(), applyPreset(), parseIntInput(), runRandom(), syncBonusVisibility(), updateQr(), drawFromRange() (+10 more)

### Community 29 - "renderPdfCompress"
Cohesion: 0.67
Nodes (3): formatBytes(), renderPdfCompress(), handleFile()

### Community 30 - "renderPdfToExcel"
Cohesion: 0.83
Nodes (4): renderPdfToExcel(), handleFile(), renderTablePreview(), runExtraction()

### Community 31 - "renderImageConvert"
Cohesion: 1.00
Nodes (3): renderImageConvert(), addFiles(), renderList()

### Community 32 - "PDF Password Unlocker"
Cohesion: 0.53
Nodes (5): renderPdfUnlock(), formatBytes(), handleFile(), processUnlock(), renderStatusActions()

### Community 34 - "Vercel Deployment Configuration"
Cohesion: 0.33
Nodes (5): buildCommand, framework, headers, outputDirectory, rewrites

### Community 35 - "NPM Build & Dev Scripts"
Cohesion: 0.50
Nodes (4): scripts, build, dev, preview

### Community 36 - "App Icon 512px Branding"
Cohesion: 0.50
Nodes (4): BP Tools 512x512 App Icon, Drafting Compass Visual Motif, White-on-Black Monochrome Branding, Ruler Graduation Scale Detail

### Community 39 - "App Icon 192px Branding"
Cohesion: 0.67
Nodes (3): BP Tools App Icon (192x192), Monochrome Drafting Compass with Ruler Markings, PWA 192x192 Icon Asset

### Community 40 - "Maskable PWA Icon Branding"
Cohesion: 0.67
Nodes (3): Maskable PWA App Icon (maskable.png), Monochrome Drafting Compass and Ruler Emblem, PWA Maskable Icon Asset

### Community 41 - "BP Tools Brand Logo"
Cohesion: 0.67
Nodes (3): BP Tools Brand Logo, Drafting Compass with Ruler Icon, Precision Engineering and Utility Tooling Motif

### Community 42 - "renderFractionsCalculator"
Cohesion: 0.53
Nodes (6): gcd(), lcm(), renderFractionsCalculator(), calcMdcMmc(), calcOperations(), calcSimplify()

### Community 43 - "renderCurrencyConverter"
Cohesion: 1.00
Nodes (4): renderCurrencyConverter(), convert(), fetchLiveRates(), renderPopularList()

### Community 44 - "renderUtilitariosView"
Cohesion: 1.00
Nodes (3): normalizeText(), renderUtilitariosView(), applyUtilFilters()

### Community 45 - "Unit Converter"
Cohesion: 1.00
Nodes (3): renderUnitsConverter(), convert(), populateSelects()

### Community 46 - "PDF to Text Extractor"
Cohesion: 1.00
Nodes (3): renderPdfToText(), handleFile(), updateTextarea()

### Community 47 - "renderPdfToWord"
Cohesion: 1.00
Nodes (3): renderPdfToWord(), handleFile(), runConversion()

### Community 48 - "renderGraphPlotter"
Cohesion: 1.00
Nodes (3): renderGraphPlotter(), drawGraph(), parseExpression()

### Community 53 - "renderImageThumbnails"
Cohesion: 1.00
Nodes (3): renderImageThumbnails(), handleFile(), updatePreview()

## Knowledge Gaps
- **22 isolated node(s):** `RFC-1321`, `RFC-4180`, `AGRESSIVE_ENGINE_PPTX.ts`, `box-detector.ts`, `pdf-to-pptx.view.ts` (+17 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 187 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `pdfjs-dist` connect `Core App State & Text-to-PDF` to `Hybrid Box Detector Engine`, `PDF to DWG CAD Converter`, `Vector PDF Editor`, `DevDependencies & TypeScript Config`, `Hybrid DOCX Bounding Box Service`, `Office Service Dependencies`, `dependencies`, `Hybrid PPTX Box Detection`?**
  _High betweenness centrality (0.154) - this node is a cross-community bridge._
- **What connects `RFC-1321`, `RFC-4180`, `AGRESSIVE_ENGINE_PPTX.ts` to the rest of the system?**
  _22 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Core App State & Text-to-PDF` be split into smaller, more focused modules?**
  _Cohesion score 0.10398289227479283 - nodes in this community are weakly interconnected._
- **Why does `bindToolHeader()` connect `Core App State & Text-to-PDF` to `initRouter`, `PDF Merge, Compress & Image-to-PDF`, `File Analyzer & Checksum`, `PDF to DWG CAD Converter`, `Excel Formula & Sheet Engine`, `Vector PDF Editor`, `main.ts`, `Image Compression & Conversion`, `DWG to PDF Converter`, `PDF Visual & Text Diff`, `showToast`, `renderFileChecksum`, `Color Palette & Contrast Tools`, `renderImageCompress`, `renderGeneratorsView`, `renderPdfCompress`, `renderPdfToExcel`, `renderImageConvert`, `PDF Password Unlocker`, `Text Manipulation & Diff Tools`, `renderDevTools`, `renderFitnessCalculator`, `renderFractionsCalculator`, `renderCurrencyConverter`, `Unit Converter`, `PDF to Text Extractor`, `renderPdfToWord`, `renderGraphPlotter`, `renderImageThumbnails`, `renderDwgToPdf`?**
  _High betweenness centrality (0.137) - this node is a cross-community bridge._
- **Should `initRouter` be split into smaller, more focused modules?**
  _Cohesion score 0.09268292682926829 - nodes in this community are weakly interconnected._
- **Why does `showToast()` connect `showToast` to `Core App State & Text-to-PDF`, `initRouter`, `PDF Merge, Compress & Image-to-PDF`, `File Analyzer & Checksum`, `PDF to DWG CAD Converter`, `Vector PDF Editor`, `main.ts`, `Image Compression & Conversion`, `DWG to PDF Converter`, `PDF Visual & Text Diff`, `renderFileChecksum`, `renderImageCompress`, `renderPdfCompress`, `renderPdfToExcel`, `renderImageConvert`, `PDF Password Unlocker`, `PDF to Text Extractor`, `renderPdfToWord`, `renderImageThumbnails`, `renderDwgToPdf`?**
  _High betweenness centrality (0.084) - this node is a cross-community bridge._
- **Should `Hybrid Box Detector Engine` be split into smaller, more focused modules?**
  _Cohesion score 0.09841269841269841 - nodes in this community are weakly interconnected._