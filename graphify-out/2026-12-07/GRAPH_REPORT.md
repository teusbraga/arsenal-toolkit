# Graph Report - BP tools  (2026-12-03)

## Corpus Check
- 106 files · ~121,514 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: .css 5, (none) 1)

## Summary
- 703 nodes · 1523 edges · 53 communities (41 shown, 12 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 63 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Core App State & Text-to-PDF
- Router & Core Calculators
- Hybrid Box Detector Engine
- PDF Merge, Compress & Image-to-PDF
- File Analyzer & Checksum
- PDF to DWG CAD Converter
- Excel Formula & Sheet Engine
- Vector PDF Editor
- App Bootstrap & Navigation Shell
- Image Compression & Conversion
- Excel to PDF Renderer
- DWG to PDF Converter
- Hybrid Office Checkpoints & Views
- History Storage Adapter
- DevDependencies & TypeScript Config
- TypeScript Compiler Options
- Hybrid DOCX Bounding Box Service
- Office Service Dependencies
- Office Service DOCX & Excel Core
- Hybrid PPTX Box Detection
- PDF Visual & Text Diff
- Runtime NPM Dependencies
- PNG Icon Generator Script
- Word to PDF Converter
- Category Views & PDF Themes
- Aggressive PPTX Conversion Engine
- Color Palette & Contrast Tools
- PDF Password Protection
- Developer Utilities & Hashing
- Fitness & Health Calculators
- QR, Barcode & Password Generators
- Fractions & GCD/LCM Calculator
- PDF Password Unlocker
- Text Manipulation & Diff Tools
- Vercel Deployment Configuration
- NPM Build & Dev Scripts
- App Icon 512px Branding
- Percentage Calculator
- Live Currency Converter
- App Icon 192px Branding
- Maskable PWA Icon Branding
- BP Tools Brand Logo
- 1st & 2nd Degree Equations
- Math Graph Plotter
- Date & Duration Calculator
- Unit Converter
- PDF to Text Extractor
- PDF to Word View
- Text to PDF Sanitizer
- PWA HTML Entry Point
- Favicon SVG Branding
- Office Service Checkpoint Stub

## God Nodes (most connected - your core abstractions)
1. `initRouter()` - 58 edges
2. `HistoryManager` - 58 edges
3. `handleRoute()` - 57 edges
4. `historyManager` - 52 edges
5. `Store` - 45 edges
6. `store` - 35 edges
7. `PdfService` - 30 edges
8. `OfficeService` - 18 edges
9. `renderPdfEdit()` - 18 edges
10. `pdfjs-dist` - 17 edges

## Surprising Connections (you probably didn't know these)
- `AGRESSIVE_ENGINE_PPTX.ts` --conceptually_related_to--> `Extrator de PDF para Office (Motor Agressivo)`  [INFERRED]
  _CHECKPOINTS/checkpoint_v1_hybrid_boxes/README.md → TODO_BUGS.md
- `Async Font Resolution (getOperatorList + commonObjs.get)` --conceptually_related_to--> `Locally Injected Images Detection Bug`  [INFERRED]
  _CHECKPOINTS/checkpoint_v2_colors_fonts/README.md → TODO_BUGS.md
- `initRouter()` --calls--> `renderEquationsCalculator()`  [EXTRACTED]
  src/app/router.ts → src/features/calculator/equations.view.ts
- `initRouter()` --calls--> `renderFractionsCalculator()`  [EXTRACTED]
  src/app/router.ts → src/features/calculator/fractions.view.ts
- `initRouter()` --calls--> `renderGraphPlotter()`  [EXTRACTED]
  src/app/router.ts → src/features/calculator/graphPlotter.view.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Vector PDF Editing Architecture** — plano_edicao_vetorial_pdf_motor_substituicao_vetorial, plano_edicao_vetorial_pdf_pdf_vector_patch_service, src_features_pdf_pdf_edit_view, src_features_pdf_pdf_service [EXTRACTED 1.00]
- **Hybrid Office Extraction Pipeline** — _checkpoints_checkpoint_v1_hybrid_boxes_readme_motor_hibrido_caixas_moveis, _checkpoints_checkpoint_v1_hybrid_boxes_readme_hybrid_office_service, _checkpoints_checkpoint_v1_hybrid_boxes_readme_box_detector, _checkpoints_checkpoint_v1_hybrid_boxes_readme_office_service [INFERRED 0.85]
- **Web-to-PDF Compiler Flow** — plano_text_to_pdf_compilador_web_mvp, plano_text_to_pdf_smart_paste_engine, plano_text_to_pdf_native_print_export, src_features_pdf_text_to_pdf_view [EXTRACTED 1.00]

## Communities (53 total, 12 thin omitted)

### Community 0 - "Core App State & Text-to-PDF"
Cohesion: 0.09
Nodes (20): Compilador Web (Ctrl+C -> Ctrl+V = PDF) MVP, historyManager, sortablejs, AppState, Listener, Store, store, ToolItem (+12 more)

### Community 1 - "Router & Core Calculators"
Cohesion: 0.07
Nodes (22): initRouter(), handleRoute(), renderFavoritesView(), renderUtilitariosView(), renderBasicCalculator(), renderMatricesCalculator(), renderRuleOfThree(), renderSalaryCalculator() (+14 more)

### Community 2 - "Hybrid Box Detector Engine"
Cohesion: 0.10
Nodes (13): BoundingBox, detectVisualBoundingBoxes(), areColorsClose(), CroppedGraphicBox, HybridOfficeService, normalizeFontName(), RichTextItem, sampleTextColor() (+5 more)

### Community 3 - "PDF Merge, Compress & Image-to-PDF"
Cohesion: 0.09
Nodes (19): renderImageToPdf(), handleFiles(), renderGrid(), updateExecuteButton(), formatBytes(), renderPdfCompress(), handleFile(), renderPdfExtract() (+11 more)

### Community 4 - "File Analyzer & Checksum"
Cohesion: 0.10
Nodes (20): RFC-1321, renderFileAnalyzer(), escapeHtml(), handleFile(), renderHexDump(), renderFileChecksum(), checkVerification(), handleFile() (+12 more)

### Community 5 - "PDF to DWG CAD Converter"
Cohesion: 0.12
Nodes (21): appendUniquePoint(), applyMatrix(), CadUnit, CadVersion, distSq(), DrawOPS, encodeDrawing(), GraphicsState (+13 more)

### Community 6 - "Excel Formula & Sheet Engine"
Cohesion: 0.16
Nodes (13): RFC-4180, CellData, ExcelService, SheetGrid, renderMiniExcel(), commitCellValue(), recalculateGrid(), renderTable() (+5 more)

### Community 7 - "Vector PDF Editor"
Cohesion: 0.14
Nodes (18): NativeTextLine, NativeTextLine, normalizeFontName(), renderPdfEdit(), convertTextToEditable(), handleFile(), processNativeText(), renderOverlayItems() (+10 more)

### Community 8 - "App Bootstrap & Navigation Shell"
Cohesion: 0.11
Nodes (6): renderBottomNav(), renderHeader(), renderSidebar(), bootstrapApp(), Map, WeakMap

### Community 9 - "Image Compression & Conversion"
Cohesion: 0.15
Nodes (15): formatBytes(), renderImageCompress(), handleFile(), triggerCompression(), renderImageConvert(), addFiles(), renderList(), ImageProcessOptions (+7 more)

### Community 10 - "Excel to PDF Renderer"
Cohesion: 0.16
Nodes (8): renderExcelToPdf(), handleFile(), renderSheetPreview(), OfficeService, renderPdfToExcel(), handleFile(), renderTablePreview(), runExtraction()

### Community 11 - "DWG to PDF Converter"
Cohesion: 0.17
Nodes (14): cloneEntityForPlot(), DwgInspectInfo, DwgToPdfOptions, DwgToPdfResult, DwgToPdfService, isDwgMagic(), isWhiteOrAdaptiveColor(), PAPER_DIMENSIONS (+6 more)

### Community 12 - "Hybrid Office Checkpoints & Views"
Cohesion: 0.11
Nodes (13): AGRESSIVE_ENGINE_PPTX.ts, box-detector.ts, hybrid-office.service.ts, pdf-to-pptx.view.ts, pdf-to-word.view.ts, Async Font Resolution (getOperatorList + commonObjs.get), Checkpoint v2.0 - Cores Reais e Fontes Nativas, pdfjsLib.getDocument (+5 more)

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

### Community 21 - "Runtime NPM Dependencies"
Cohesion: 0.17
Nodes (12): dependencies, html2canvas@^1.4.1, nasjidwg@^0.19.0, @pdfsmaller/pdf-encrypt@^1.2.0, sortablejs@^1.15.7, @vercel/analytics@^2.0.1, workbox-window@^7.3.0, html2canvas (+4 more)

### Community 22 - "PNG Icon Generator Script"
Cohesion: 0.20
Nodes (8): crc32(), crcTable, createChunk(), createPng(), fs, iconsDir, path, zlib

### Community 23 - "Word to PDF Converter"
Cohesion: 0.27
Nodes (8): docx-preview@^0.4.1, docx-preview, cleanWinAnsi(), DocxConversionResult, hexToRgb(), normalizeFontFamily(), parseCssColor(), WordToPdfService

### Community 24 - "Category Views & PDF Themes"
Cohesion: 0.27
Nodes (9): CATEGORIES_LIST, renderAdSlot(), PDF_THEMES, PdfFeatureDef, PdfThemeSection, renderCategoryView(), renderGenericCategory(), renderPdfCategoryHub() (+1 more)

### Community 25 - "Aggressive PPTX Conversion Engine"
Cohesion: 0.24
Nodes (4): AggressiveEnginePptx, AggressiveEnginePptx, pptxgenjs@^4.0.1, pptxgenjs

### Community 26 - "Color Palette & Contrast Tools"
Cohesion: 0.25
Nodes (7): getLuminance(), hexToRgb(), renderColorsView(), updateColorValues(), updateContrast(), rgbToHex(), rgbToHsl()

### Community 27 - "PDF Password Protection"
Cohesion: 0.31
Nodes (6): renderPdfLock(), calculateStrength(), formatBytes(), handleFile(), resetState(), updateStrength()

### Community 30 - "QR, Barcode & Password Generators"
Cohesion: 0.29
Nodes (3): drawQrCodeOnCanvas(), renderGeneratorsView(), updateQr()

### Community 31 - "Fractions & GCD/LCM Calculator"
Cohesion: 0.53
Nodes (6): gcd(), lcm(), renderFractionsCalculator(), calcMdcMmc(), calcOperations(), calcSimplify()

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

### Community 38 - "Live Currency Converter"
Cohesion: 1.00
Nodes (4): renderCurrencyConverter(), convert(), fetchLiveRates(), renderPopularList()

### Community 39 - "App Icon 192px Branding"
Cohesion: 0.67
Nodes (3): BP Tools App Icon (192x192), Monochrome Drafting Compass with Ruler Markings, PWA 192x192 Icon Asset

### Community 40 - "Maskable PWA Icon Branding"
Cohesion: 0.67
Nodes (3): Maskable PWA App Icon (maskable.png), Monochrome Drafting Compass and Ruler Emblem, PWA Maskable Icon Asset

### Community 41 - "BP Tools Brand Logo"
Cohesion: 0.67
Nodes (3): BP Tools Brand Logo, Drafting Compass with Ruler Icon, Precision Engineering and Utility Tooling Motif

### Community 43 - "Math Graph Plotter"
Cohesion: 1.00
Nodes (3): renderGraphPlotter(), drawGraph(), parseExpression()

### Community 45 - "Unit Converter"
Cohesion: 1.00
Nodes (3): renderUnitsConverter(), convert(), populateSelects()

### Community 46 - "PDF to Text Extractor"
Cohesion: 1.00
Nodes (3): renderPdfToText(), handleFile(), updateTextarea()

### Community 47 - "PDF to Word View"
Cohesion: 1.00
Nodes (3): renderPdfToWord(), handleFile(), runConversion()

## Knowledge Gaps
- **22 isolated node(s):** `RFC-4180`, `RFC-1321`, `pdfjsLib.getDocument`, `NativeTextLine`, `historyManager` (+17 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 183 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `pdfjs-dist` connect `Office Service Dependencies` to `Core App State & Text-to-PDF`, `Hybrid Box Detector Engine`, `PDF to DWG CAD Converter`, `Vector PDF Editor`, `DevDependencies & TypeScript Config`, `Hybrid DOCX Bounding Box Service`, `Hybrid PPTX Box Detection`, `Word to PDF Converter`?**
  _High betweenness centrality (0.170) - this node is a cross-community bridge._
- **What connects `RFC-4180`, `RFC-1321`, `pdfjsLib.getDocument` to the rest of the system?**
  _22 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Core App State & Text-to-PDF` be split into smaller, more focused modules?**
  _Cohesion score 0.08767709168671478 - nodes in this community are weakly interconnected._
- **Why does `initRouter()` connect `Router & Core Calculators` to `Core App State & Text-to-PDF`, `PDF Merge, Compress & Image-to-PDF`, `File Analyzer & Checksum`, `PDF to DWG CAD Converter`, `Excel Formula & Sheet Engine`, `Vector PDF Editor`, `App Bootstrap & Navigation Shell`, `Image Compression & Conversion`, `Excel to PDF Renderer`, `DWG to PDF Converter`, `PDF Visual & Text Diff`, `Category Views & PDF Themes`, `Color Palette & Contrast Tools`, `PDF Password Protection`, `Developer Utilities & Hashing`, `Fitness & Health Calculators`, `QR, Barcode & Password Generators`, `Fractions & GCD/LCM Calculator`, `PDF Password Unlocker`, `Text Manipulation & Diff Tools`, `Percentage Calculator`, `Live Currency Converter`, `1st & 2nd Degree Equations`, `Math Graph Plotter`, `Date & Duration Calculator`, `Unit Converter`, `PDF to Text Extractor`, `PDF to Word View`, `Text to PDF Sanitizer`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `Router & Core Calculators` be split into smaller, more focused modules?**
  _Cohesion score 0.07307692307692308 - nodes in this community are weakly interconnected._
- **Why does `HistoryManager` connect `Core App State & Text-to-PDF` to `File Analyzer & Checksum`, `PDF to DWG CAD Converter`, `Excel Formula & Sheet Engine`, `Vector PDF Editor`, `Image Compression & Conversion`, `DWG to PDF Converter`, `History Storage Adapter`, `Word to PDF Converter`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Should `Hybrid Box Detector Engine` be split into smaller, more focused modules?**
  _Cohesion score 0.09841269841269841 - nodes in this community are weakly interconnected._