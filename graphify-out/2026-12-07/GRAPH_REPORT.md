# Graph Report - BP tools  (2026-12-07)

## Corpus Check
- 103 files · ~126,776 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: .css 5, (none) 1)

## Summary
- 760 nodes · 1900 edges · 49 communities (41 shown, 8 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 67 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6a61133e`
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
- Office Service DOCX & Excel Core
- Hybrid PPTX Box Detection
- PDF Visual & Text Diff
- showToast
- PNG Icon Generator Script
- Word to PDF Converter
- renderFileChecksum
- Aggressive PPTX Conversion Engine
- Color Palette & Contrast Tools
- renderImageCompress
- renderFitnessCalculator
- renderPdfCompress
- renderPdfToExcel
- renderImageConvert
- PDF Password Unlocker
- Text Manipulation & Diff Tools
- Vercel Deployment Configuration
- NPM Build & Dev Scripts
- App Icon 512px Branding
- Percentage Calculator
- App Icon 192px Branding
- Maskable PWA Icon Branding
- BP Tools Brand Logo
- Unit Converter
- PDF to Text Extractor
- renderPdfOrganize
- text-to-pdf.view.ts
- PWA HTML Entry Point
- Favicon SVG Branding
- Office Service Checkpoint Stub

## God Nodes (most connected - your core abstractions)
1. `bindToolHeader()` - 109 edges
2. `showToast()` - 85 edges
3. `initRouter()` - 58 edges
4. `HistoryManager` - 58 edges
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
- `initRouter()` --calls--> `renderFractionsCalculator()`  [EXTRACTED]
  src/app/router.ts → src/features/calculator/fractions.view.ts
- `initRouter()` --calls--> `renderMatricesCalculator()`  [EXTRACTED]
  src/app/router.ts → src/features/calculator/matrices.view.ts
- `initRouter()` --calls--> `renderPercentageCalculator()`  [EXTRACTED]
  src/app/router.ts → src/features/calculator/percentage.view.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Vector PDF Editing Architecture** — plano_edicao_vetorial_pdf_motor_substituicao_vetorial, src_features_pdf_pdf_vector_patch_service, src_features_pdf_pdf_edit_view, src_features_pdf_pdf_service [EXTRACTED 1.00]
- **Web-to-PDF Compiler Flow** — plano_text_to_pdf_compilador_web_mvp, plano_text_to_pdf_smart_paste_engine, plano_text_to_pdf_native_print_export, src_features_pdf_text_to_pdf_view [EXTRACTED 1.00]
- **Hybrid Office Extraction Pipeline** — _checkpoints_checkpoint_v1_hybrid_boxes_readme_motor_hibrido_caixas_moveis, _checkpoints_checkpoint_v1_hybrid_boxes_readme_hybrid_office_service, _checkpoints_checkpoint_v1_hybrid_boxes_readme_box_detector, _checkpoints_checkpoint_v1_hybrid_boxes_readme_office_service [INFERRED 0.85]

## Communities (49 total, 8 thin omitted)

### Community 0 - "Core App State & Text-to-PDF"
Cohesion: 0.10
Nodes (26): sortablejs, getCategoryIcon(), renderFavoritesView(), Listener, parseStoredArray(), Store, store, ToastType (+18 more)

### Community 1 - "initRouter"
Cohesion: 0.11
Nodes (15): initRouter(), handleRoute(), renderBasicCalculator(), renderEquationsCalculator(), renderGraphPlotter(), drawGraph(), parseExpression(), renderSalaryCalculator() (+7 more)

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
Cohesion: 0.07
Nodes (32): AppState, CATEGORIES_LIST, ToolItem, TOOLS_LIST, renderAdSlot(), getActiveSection(), renderBottomNav(), updateBottomNavState() (+24 more)

### Community 9 - "Image Compression & Conversion"
Cohesion: 0.23
Nodes (8): ImageProcessOptions, ImageService, ThumbnailOptions, PresetItem, PRESETS, renderImageThumbnails(), handleFile(), updatePreview()

### Community 11 - "DWG to PDF Converter"
Cohesion: 0.18
Nodes (15): nasjidwg@^0.19.0, nasjidwg, cloneEntityForPlot(), DwgInspectInfo, DwgToPdfOptions, DwgToPdfResult, DwgToPdfService, isDwgMagic() (+7 more)

### Community 12 - "pdf-vector-patch.service.ts"
Cohesion: 0.06
Nodes (40): AGRESSIVE_ENGINE_PPTX.ts, box-detector.ts, hybrid-office.service.ts, pdf-to-pptx.view.ts, pdf-to-word.view.ts, Async Font Resolution (getOperatorList + commonObjs.get), Checkpoint v2.0 - Cores Reais e Fontes Nativas, pdfjsLib.getDocument (+32 more)

### Community 13 - "History Storage Adapter"
Cohesion: 0.18
Nodes (3): LocalStorageHistoryAdapter, HistoryRecord, IHistoryRepository

### Community 14 - "DevDependencies & TypeScript Config"
Cohesion: 0.10
Nodes (27): dependencies, docx-preview@^0.4.1, html2canvas@^1.4.1, @pdfsmaller/pdf-encrypt@^1.2.0, sortablejs@^1.15.7, @vercel/analytics@^2.0.1, workbox-window@^7.3.0, devDependencies (+19 more)

### Community 15 - "TypeScript Compiler Options"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, isolatedModules, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 16 - "Hybrid DOCX Bounding Box Service"
Cohesion: 0.20
Nodes (8): BoundingBox, detectVisualBoundingBoxes(), CroppedGraphicBox, HybridOfficeService, renderPdfToPptx(), renderPdfToWord(), handleFile(), runConversion()

### Community 17 - "Office Service Dependencies"
Cohesion: 0.19
Nodes (13): DocxBlock, DocxBlock, docx@^9.8.1, jszip@^3.10.2, pdf-lib@^1.17.1, pdfjs-dist@^6.3.289, xlsx@^0.18.5, docx (+5 more)

### Community 19 - "Hybrid PPTX Box Detection"
Cohesion: 0.24
Nodes (8): BoundingBox, detectVisualBoundingBoxes(), areColorsClose(), CroppedGraphicBox, HybridOfficeService, normalizeFontName(), RichTextItem, sampleTextColor()

### Community 20 - "PDF Visual & Text Diff"
Cohesion: 0.24
Nodes (13): renderPdfCompare(), buildDiffTokens(), checkReady(), computeLCS(), computeTextDiff(), computeVisualDiff(), copyToCanvas(), escapeHtml() (+5 more)

### Community 21 - "showToast"
Cohesion: 0.12
Nodes (21): showToast(), renderImageBase64(), handleFile(), renderImageResize(), handleFile(), renderDwgToPdf(), handleFile(), renderExcelToPdf() (+13 more)

### Community 22 - "PNG Icon Generator Script"
Cohesion: 0.20
Nodes (8): crc32(), crcTable, createChunk(), createPng(), fs, iconsDir, path, zlib

### Community 23 - "Word to PDF Converter"
Cohesion: 0.39
Nodes (6): cleanWinAnsi(), DocxConversionResult, hexToRgb(), normalizeFontFamily(), parseCssColor(), WordToPdfService

### Community 24 - "renderFileChecksum"
Cohesion: 0.60
Nodes (6): renderFileChecksum(), checkVerification(), handleFile(), highlightCard(), resetCardHighlights(), showFeedback()

### Community 25 - "Aggressive PPTX Conversion Engine"
Cohesion: 0.24
Nodes (4): AggressiveEnginePptx, AggressiveEnginePptx, pptxgenjs@^4.0.1, pptxgenjs

### Community 26 - "Color Palette & Contrast Tools"
Cohesion: 0.25
Nodes (7): getLuminance(), hexToRgb(), renderColorsView(), updateColorValues(), updateContrast(), rgbToHex(), rgbToHsl()

### Community 27 - "renderImageCompress"
Cohesion: 1.00
Nodes (4): formatBytes(), renderImageCompress(), handleFile(), triggerCompression()

### Community 28 - "renderFitnessCalculator"
Cohesion: 0.06
Nodes (19): normalizeText(), renderUtilitariosView(), applyUtilFilters(), gcd(), lcm(), renderFractionsCalculator(), calcMdcMmc(), calcOperations() (+11 more)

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

### Community 45 - "Unit Converter"
Cohesion: 1.00
Nodes (3): renderUnitsConverter(), convert(), populateSelects()

### Community 46 - "PDF to Text Extractor"
Cohesion: 1.00
Nodes (3): renderPdfToText(), handleFile(), updateTextarea()

### Community 47 - "renderPdfOrganize"
Cohesion: 0.33
Nodes (6): renderPdfOrganize(), handleFile(), renderGrid(), renderPdfToWord(), handleFile(), runConversion()

### Community 48 - "text-to-pdf.view.ts"
Cohesion: 0.32
Nodes (4): Compilador Web (Ctrl+C -> Ctrl+V = PDF) MVP, historyManager, renderTextToPdf(), sanitizeWebHtml()

## Knowledge Gaps
- **22 isolated node(s):** `RFC-4180`, `RFC-1321`, `historyManager`, `AGRESSIVE_ENGINE_PPTX.ts`, `box-detector.ts` (+17 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 183 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `pdfjs-dist` connect `Office Service Dependencies` to `Core App State & Text-to-PDF`, `Hybrid Box Detector Engine`, `PDF to DWG CAD Converter`, `Vector PDF Editor`, `DevDependencies & TypeScript Config`, `Hybrid DOCX Bounding Box Service`, `Hybrid PPTX Box Detection`?**
  _High betweenness centrality (0.157) - this node is a cross-community bridge._
- **What connects `RFC-4180`, `RFC-1321`, `historyManager` to the rest of the system?**
  _22 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Core App State & Text-to-PDF` be split into smaller, more focused modules?**
  _Cohesion score 0.10123180291153415 - nodes in this community are weakly interconnected._
- **Why does `bindToolHeader()` connect `Core App State & Text-to-PDF` to `initRouter`, `PDF Merge, Compress & Image-to-PDF`, `File Analyzer & Checksum`, `PDF to DWG CAD Converter`, `Excel Formula & Sheet Engine`, `Vector PDF Editor`, `Image Compression & Conversion`, `DWG to PDF Converter`, `PDF Visual & Text Diff`, `showToast`, `renderFileChecksum`, `Color Palette & Contrast Tools`, `renderImageCompress`, `renderFitnessCalculator`, `renderPdfCompress`, `renderPdfToExcel`, `renderImageConvert`, `PDF Password Unlocker`, `Text Manipulation & Diff Tools`, `Percentage Calculator`, `Unit Converter`, `PDF to Text Extractor`, `renderPdfOrganize`, `text-to-pdf.view.ts`?**
  _High betweenness centrality (0.132) - this node is a cross-community bridge._
- **Should `initRouter` be split into smaller, more focused modules?**
  _Cohesion score 0.11384615384615385 - nodes in this community are weakly interconnected._
- **Why does `showToast()` connect `showToast` to `Core App State & Text-to-PDF`, `PDF Password Unlocker`, `PDF Merge, Compress & Image-to-PDF`, `File Analyzer & Checksum`, `PDF to DWG CAD Converter`, `Vector PDF Editor`, `Image Compression & Conversion`, `DWG to PDF Converter`, `PDF to Text Extractor`, `renderPdfOrganize`, `text-to-pdf.view.ts`, `PDF Visual & Text Diff`, `renderFileChecksum`, `renderImageCompress`, `renderPdfCompress`, `renderPdfToExcel`, `renderImageConvert`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **Should `Hybrid Box Detector Engine` be split into smaller, more focused modules?**
  _Cohesion score 0.09841269841269841 - nodes in this community are weakly interconnected._