# Hybrid DOCX Bounding Box Service

> 16 nodes · cohesion 0.20

## Key Concepts

- **checkpoint_v1_hybrid_boxes/hybrid-office.service.ts** (10 connections) — `_CHECKPOINTS/checkpoint_v1_hybrid_boxes/hybrid-office.service.ts`
- **checkpoint_v1_hybrid_boxes/pdf-to-pptx.view.ts** (7 connections) — `_CHECKPOINTS/checkpoint_v1_hybrid_boxes/pdf-to-pptx.view.ts`
- **HybridOfficeService** (6 connections) — `_CHECKPOINTS/checkpoint_v1_hybrid_boxes/hybrid-office.service.ts`
- **checkpoint_v1_hybrid_boxes/pdf-to-word.view.ts** (6 connections) — `_CHECKPOINTS/checkpoint_v1_hybrid_boxes/pdf-to-word.view.ts`
- **.extractNonTextGraphicBoxes()** (4 connections) — `_CHECKPOINTS/checkpoint_v1_hybrid_boxes/hybrid-office.service.ts`
- **renderPdfToPptx()** (4 connections) — `_CHECKPOINTS/checkpoint_v1_hybrid_boxes/pdf-to-pptx.view.ts`
- **checkpoint_v1_hybrid_boxes/box-detector.ts** (3 connections) — `_CHECKPOINTS/checkpoint_v1_hybrid_boxes/box-detector.ts`
- **detectVisualBoundingBoxes()** (3 connections) — `_CHECKPOINTS/checkpoint_v1_hybrid_boxes/box-detector.ts`
- **.pdfToPptxHybrid()** (3 connections) — `_CHECKPOINTS/checkpoint_v1_hybrid_boxes/hybrid-office.service.ts`
- **renderPdfToWord()** (3 connections) — `_CHECKPOINTS/checkpoint_v1_hybrid_boxes/pdf-to-word.view.ts`
- **BoundingBox** (2 connections) — `_CHECKPOINTS/checkpoint_v1_hybrid_boxes/box-detector.ts`
- **.pdfToDocxHybrid()** (2 connections) — `_CHECKPOINTS/checkpoint_v1_hybrid_boxes/hybrid-office.service.ts`
- **handleFile()** (2 connections) — `_CHECKPOINTS/checkpoint_v1_hybrid_boxes/pdf-to-word.view.ts`
- **runConversion()** (2 connections) — `_CHECKPOINTS/checkpoint_v1_hybrid_boxes/pdf-to-word.view.ts`
- **CroppedGraphicBox** (1 connections) — `_CHECKPOINTS/checkpoint_v1_hybrid_boxes/hybrid-office.service.ts`
- **handleFile()** (1 connections) — `_CHECKPOINTS/checkpoint_v1_hybrid_boxes/pdf-to-pptx.view.ts`

## Relationships

- [Office Service Dependencies](Office_Service_Dependencies.md) (5 shared connections)
- [Office Service DOCX & Excel Core](Office_Service_DOCX_&_Excel_Core.md) (3 shared connections)
- [Hybrid Box Detector Engine](Hybrid_Box_Detector_Engine.md) (2 shared connections)
- [Aggressive PPTX Conversion Engine](Aggressive_PPTX_Conversion_Engine.md) (1 shared connections)

## Source Files

- `_CHECKPOINTS/checkpoint_v1_hybrid_boxes/box-detector.ts`
- `_CHECKPOINTS/checkpoint_v1_hybrid_boxes/hybrid-office.service.ts`
- `_CHECKPOINTS/checkpoint_v1_hybrid_boxes/pdf-to-pptx.view.ts`
- `_CHECKPOINTS/checkpoint_v1_hybrid_boxes/pdf-to-word.view.ts`

## Audit Trail

- EXTRACTED: 35 (100%)
- INFERRED: 0 (0%)
- AMBIGUOUS: 0 (0%)

---

*Part of the graphify knowledge wiki. See [index](index.md) to navigate.*