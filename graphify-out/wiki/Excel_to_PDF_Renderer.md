# Excel to PDF Renderer

> 21 nodes · cohesion 0.16

## Key Concepts

- **OfficeService** (18 connections) — `src/features/pdf/office.service.ts`
- **renderPdfToExcel()** (8 connections) — `src/features/pdf/pdf-to-excel.view.ts`
- **renderExcelToPdf()** (7 connections) — `src/features/pdf/excel-to-pdf.view.ts`
- **.excelToPdf()** (5 connections) — `src/features/pdf/office.service.ts`
- **.wordToPdf()** (5 connections) — `src/features/pdf/office.service.ts`
- **.pdfToXlsx()** (4 connections) — `src/features/pdf/office.service.ts`
- **.escapeXml()** (3 connections) — `src/features/pdf/office.service.ts`
- **.pdfToPptx()** (3 connections) — `src/features/pdf/office.service.ts`
- **.sanitizeWinAnsi()** (3 connections) — `src/features/pdf/office.service.ts`
- **.truncateTextToWidth()** (3 connections) — `src/features/pdf/office.service.ts`
- **runExtraction()** (3 connections) — `src/features/pdf/pdf-to-excel.view.ts`
- **handleFile()** (2 connections) — `src/features/pdf/excel-to-pdf.view.ts`
- **renderSheetPreview()** (2 connections) — `src/features/pdf/excel-to-pdf.view.ts`
- **.applyAutoColumnWidths()** (2 connections) — `src/features/pdf/office.service.ts`
- **.extractImageBase64()** (2 connections) — `src/features/pdf/office.service.ts`
- **.parseExcelWorkbook()** (2 connections) — `src/features/pdf/office.service.ts`
- **.parseSmartCellValue()** (2 connections) — `src/features/pdf/office.service.ts`
- **.pdfToDocx()** (2 connections) — `src/features/pdf/office.service.ts`
- **.wrapText()** (2 connections) — `src/features/pdf/office.service.ts`
- **handleFile()** (2 connections) — `src/features/pdf/pdf-to-excel.view.ts`
- **renderTablePreview()** (2 connections) — `src/features/pdf/pdf-to-excel.view.ts`

## Relationships

- [Core App State & Text-to-PDF](Core_App_State_&_Text-to-PDF.md) (8 shared connections)
- [Router & Core Calculators](Router_&_Core_Calculators.md) (5 shared connections)
- [Office Service Dependencies](Office_Service_Dependencies.md) (1 shared connections)

## Source Files

- `src/features/pdf/excel-to-pdf.view.ts`
- `src/features/pdf/office.service.ts`
- `src/features/pdf/pdf-to-excel.view.ts`

## Audit Trail

- EXTRACTED: 47 (98%)
- INFERRED: 1 (2%)
- AMBIGUOUS: 0 (0%)

---

*Part of the graphify knowledge wiki. See [index](index.md) to navigate.*