# PDF Merge, Compress & Image-to-PDF

> 34 nodes · cohesion 0.09

## Key Concepts

- **PdfService** (30 connections) — `src/features/pdf/pdf.service.ts`
- **renderPdfExtract()** (9 connections) — `src/features/pdf/pdf-extract.view.ts`
- **renderImageToPdf()** (8 connections) — `src/features/pdf/image-to-pdf.view.ts`
- **renderPdfCompress()** (8 connections) — `src/features/pdf/pdf-compress.view.ts`
- **renderPdfMerge()** (8 connections) — `src/features/pdf/pdf-merge.view.ts`
- **renderPdfOrganize()** (7 connections) — `src/features/pdf/pdf-organize.view.ts`
- **.readFileAsArrayBuffer()** (6 connections) — `src/features/pdf/pdf.service.ts`
- **renderGrid()** (5 connections) — `src/features/pdf/image-to-pdf.view.ts`
- **renderGrid()** (5 connections) — `src/features/pdf/pdf-merge.view.ts`
- **renderGrid()** (4 connections) — `src/features/pdf/pdf-organize.view.ts`
- **formatBytes()** (3 connections) — `src/features/pdf/pdf-compress.view.ts`
- **renderGrid()** (3 connections) — `src/features/pdf/pdf-extract.view.ts`
- **handleFiles()** (3 connections) — `src/features/pdf/pdf-merge.view.ts`
- **updateMergeButton()** (3 connections) — `src/features/pdf/pdf-merge.view.ts`
- **.compressPdfViaCanvas()** (3 connections) — `src/features/pdf/pdf.service.ts`
- **.imagesToPdf()** (3 connections) — `src/features/pdf/pdf.service.ts`
- **.pdfToImagesZip()** (3 connections) — `src/features/pdf/pdf.service.ts`
- **handleFiles()** (2 connections) — `src/features/pdf/image-to-pdf.view.ts`
- **updateExecuteButton()** (2 connections) — `src/features/pdf/image-to-pdf.view.ts`
- **handleFile()** (2 connections) — `src/features/pdf/pdf-compress.view.ts`
- **handleFile()** (2 connections) — `src/features/pdf/pdf-extract.view.ts`
- **updateExecuteButton()** (2 connections) — `src/features/pdf/pdf-extract.view.ts`
- **handleFile()** (2 connections) — `src/features/pdf/pdf-organize.view.ts`
- **.extractPages()** (2 connections) — `src/features/pdf/pdf.service.ts`
- **.loadAllPagesThumbnails()** (2 connections) — `src/features/pdf/pdf.service.ts`
- *... and 9 more nodes in this community*

## Relationships

- [Core App State & Text-to-PDF](Core_App_State_&_Text-to-PDF.md) (23 shared connections)
- [Router & Core Calculators](Router_&_Core_Calculators.md) (12 shared connections)
- [Vector PDF Editor](Vector_PDF_Editor.md) (2 shared connections)
- [PDF Password Protection](PDF_Password_Protection.md) (1 shared connections)

## Source Files

- `src/features/pdf/image-to-pdf.view.ts`
- `src/features/pdf/pdf-compress.view.ts`
- `src/features/pdf/pdf-extract.view.ts`
- `src/features/pdf/pdf-merge.view.ts`
- `src/features/pdf/pdf-organize.view.ts`
- `src/features/pdf/pdf.service.ts`

## Audit Trail

- EXTRACTED: 88 (99%)
- INFERRED: 1 (1%)
- AMBIGUOUS: 0 (0%)

---

*Part of the graphify knowledge wiki. See [index](index.md) to navigate.*