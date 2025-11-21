# Assets Folder Structure

This folder contains all images, logos, documents, and other media for the MAIVAN website.

## Folder Organization

### `/images/logo/`
- Place your logo files here (PNG, SVG, etc.)
- Current: `maivan-logo.svg` (placeholder)
- Recommended sizes:
  - Logo: 200x60px (for header)
  - Favicon: 32x32px

### `/images/case-studies/`
- Store images for case studies here
- Naming convention: `[case-study-id]-[description].jpg`
- Examples:
  - `spatial-catchment-analysis-heatmap.jpg`
  - `ai-sales-forecasting-chart.png`
  - `survey-automation-dashboard.jpg`

### `/images/blog/`
- Store blog post images here
- Naming convention: `[blog-id]-[description].jpg`
- Examples:
  - `spatial-intelligence-gcc-hero.jpg`
  - `survey-qc-automation-diagram.png`

### `/images/products/`
- Store product screenshots/mockups here
- Naming convention: `[product-id]-[view].jpg`
- Examples:
  - `hmd-explorer-dashboard.jpg`
  - `surveylab-interface.png`

### `/images/team/`
- Store team member photos here
- Naming convention: `[name].jpg`
- Recommended size: 400x400px (square)

### `/documents/case-studies/`
- Store downloadable PDFs for detailed case studies
- Naming convention: `[case-study-id]-full-report.pdf`
- Examples:
  - `spatial-catchment-analysis-full-report.pdf`
  - `ai-governance-readiness-full-report.pdf`

## Image Guidelines

### Recommended Formats
- **Photos**: JPG (optimized, 80-90% quality)
- **Graphics/Charts**: PNG (for transparency)
- **Logos**: SVG (scalable) or PNG
- **Documents**: PDF

### Optimization
- Compress images before uploading
- Recommended tools:
  - TinyPNG (https://tinypng.com/)
  - Squoosh (https://squoosh.app/)
- Target file size: < 500KB per image

### Dimensions
- **Hero Images**: 1920x1080px
- **Case Study Images**: 800x600px
- **Blog Thumbnails**: 600x400px
- **Product Screenshots**: 1200x800px
- **Team Photos**: 400x400px

## Using Images in Content

### In Case Studies (data/case-studies.json)
```json
{
  "id": "spatial-catchment-analysis",
  "image": "assets/images/case-studies/spatial-catchment-analysis-heatmap.jpg",
  "gallery": [
    "assets/images/case-studies/spatial-catchment-analysis-map.jpg",
    "assets/images/case-studies/spatial-catchment-analysis-chart.png"
  ],
  "pdfReport": "assets/documents/case-studies/spatial-catchment-analysis-full-report.pdf"
}
```

### In Blog Posts (data/blog-posts.json)
```json
{
  "id": "spatial-intelligence-gcc",
  "image": "assets/images/blog/spatial-intelligence-gcc-hero.jpg"
}
```

### In Products (data/products.json)
```json
{
  "id": "hmd-explorer",
  "image": "assets/images/products/hmd-explorer-dashboard.jpg"
}
```

## Notes
- All paths are relative to the website root
- Use forward slashes (/) in paths
- Keep filenames lowercase with hyphens
- No spaces in filenames
