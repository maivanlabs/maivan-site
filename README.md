# MAIVAN Website - Complete Content Management Guide

This website is designed to be **extremely easy to edit** without touching the code. All content is stored in JSON files in the `/data` folder, and all images go in the `/assets` folder.

## 📁 Folder Structure
```
/
├── index.html              # Main page (rarely needs editing)
├── styles.css              # Colors and design
├── main.js                 # Dynamic content loader
├── data/                   # 📝 EDIT THESE FILES TO UPDATE CONTENT
│   ├── case-studies.json
│   ├── blog-posts.json
│   ├── services.json
│   ├── products.json
│   └── config.json
├── assets/                 # 🖼️ PUT ALL IMAGES HERE
│   ├── images/
│   │   ├── logo/
│   │   ├── case-studies/
│   │   ├── blog/
│   │   ├── products/
│   │   └── team/
│   └── documents/
│       └── case-studies/   # PDF reports
└── README.md               # This file
```

## 🎨 How to Add/Edit Content

### 1. Adding a New Case Study
1. Add your case study image to `assets/images/case-studies/`
2. (Optional) Add a PDF report to `assets/documents/case-studies/`
3. Edit `data/case-studies.json` and add:

```json
{
  "id": "unique-id",
  "sector": "Industry Name",
  "title": "Case Study Title",
  "summary": "Brief description...",
  "challenge": "What was the problem?",
  "approach": "How did you solve it?",
  "impact": "What were the results?",
  "image": "assets/images/case-studies/your-image.jpg",
  "pdfReport": "assets/documents/case-studies/your-report.pdf"
}
```

### 2. Adding a New Blog Post
1. Add your blog image to `assets/images/blog/`
2. Edit `data/blog-posts.json`:

```json
{
  "id": "unique-id",
  "category": "Category Name",
  "title": "Blog Post Title",
  "summary": "Short description...",
  "date": "2025-01-20",
  "image": "assets/images/blog/your-image.jpg",
  "author": "Author Name"
}
```

### 3. Adding/Editing Services
Edit `data/services.json`:

```json
{
  "id": "service-id",
  "icon": "fa-icon-name",
  "title": "Service Name",
  "items": [
    "Service feature 1",
    "Service feature 2",
    "Service feature 3"
  ]
}
```

**Finding Icons**: Visit [FontAwesome Icons](https://fontawesome.com/icons) and use the icon name (e.g., `fa-chart-line`, `fa-database`).

### 4. Adding a New Product
1. Add product screenshot to `assets/images/products/`
2. Edit `data/products.json`:

```json
{
  "id": "product-id",
  "title": "Product Name",
  "description": "What does it do?",
  "status": "Coming Soon",
  "url": "",
  "image": "assets/images/products/your-screenshot.jpg"
}
```

### 5. Changing Site-wide Settings
Edit `data/config.json` to change:
- Site name and tagline
- Contact email and location
- Hero section text
- About section content

## 🎨 Changing Colors/Logo

### Colors
Open `styles.css` and edit the `:root` variables at the top:

```css
:root {
    --color-primary-dark: #0A1A2F;      /* Dark background */
    --color-accent-teal: #1EE6C8;       /* Teal accent */
    --color-accent-purple: #8E4CF9;     /* Purple accent */
    /* ... */
}
```

### Logo
**Option 1: Use the SVG logo**
- Replace `assets/images/logo/maivan-logo.svg` with your own SVG

**Option 2: Use a PNG/JPG logo**
1. Add your logo to `assets/images/logo/your-logo.png`
2. In `index.html`, find line ~20 and replace:
   ```html
   <a href="#" class="logo">MAIVAN<span>.</span></a>
   ```
   with:
   ```html
   <a href="#" class="logo"><img src="assets/images/logo/your-logo.png" alt="MAIVAN" style="height: 40px;"></a>
   ```

## 🖼️ Image Guidelines

### Recommended Sizes
- **Logo**: 200x60px
- **Case Study Images**: 800x600px
- **Blog Images**: 600x400px
- **Product Screenshots**: 1200x800px

### Optimization
- Compress images before uploading
- Use tools like [TinyPNG](https://tinypng.com/) or [Squoosh](https://squoosh.app/)
- Target: < 500KB per image

### Formats
- **Photos**: JPG
- **Graphics/Charts**: PNG
- **Logos**: SVG or PNG
- **Documents**: PDF

## 🧪 Testing Locally
1. Open a terminal in this folder
2. Run: `python -m http.server 8080`
3. Visit: `http://localhost:8080`

## 🚀 Deploying to GitHub Pages
See `maivan_walkthrough.md` for deployment instructions.

## 💡 Tips
- Keep filenames lowercase with hyphens (e.g., `my-case-study.jpg`)
- No spaces in filenames
- Use descriptive names
- All paths use forward slashes (`/`)
- Paths are relative to the website root

## 🆘 Need Help?
- Check `assets/README.md` for detailed image guidelines
- All content is in JSON format - easy to edit in any text editor
- No coding knowledge required!
