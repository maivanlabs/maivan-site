# MAIVAN Content Writing Templates

This guide shows you exactly how to write content for each section of your website.

## 📝 Case Study Template

### File: `data/case-studies.json`

```json
{
  "id": "unique-slug-name",
  "sector": "Industry (e.g., Retail, Government, Healthcare)",
  "title": "Descriptive Title of the Case Study",
  "summary": "One sentence describing the project outcome (50-100 words)",
  "challenge": "What problem did the client face?",
  "approach": "How did MAIVAN solve it? (mention tools/methods)",
  "impact": "What were the measurable results?",
  "image": "assets/images/case-studies/your-image.jpg",
  "pdfReport": "assets/documents/case-studies/your-report.pdf"
}
```

**Example:**
```json
{
  "id": "retail-footfall-optimization",
  "sector": "Retail Real Estate",
  "title": "Footfall Optimization for Dubai Mall",
  "summary": "Increased visitor engagement by 35% through AI-powered spatial analysis and targeted marketing.",
  "challenge": "Mall management needed to understand visitor patterns to optimize tenant placement and marketing spend.",
  "approach": "Deployed HMD sensors, analyzed 2M+ visitor journeys using PostGIS and Python, created interactive dashboards.",
  "impact": "35% increase in dwell time, 22% improvement in tenant satisfaction, AED 1.2M saved in marketing costs.",
  "image": "assets/images/case-studies/dubai-mall-heatmap.jpg",
  "pdfReport": "assets/documents/case-studies/dubai-mall-full-report.pdf"
}
```

---

## 📰 Blog Post Template

### File: `data/blog-posts.json`

```json
{
  "id": "unique-slug-name",
  "category": "Category Name",
  "title": "Engaging Blog Post Title",
  "summary": "Brief 1-2 sentence summary that hooks the reader",
  "date": "YYYY-MM-DD",
  "image": "assets/images/blog/your-image.jpg",
  "author": "Author Name or 'MAIVAN Research Team'"
}
```

**Example:**
```json
{
  "id": "future-of-retail-analytics",
  "category": "Spatial Intelligence",
  "title": "The Future of Retail Analytics in the Middle East",
  "summary": "How AI and spatial data are transforming how malls understand and serve their customers in the GCC region.",
  "date": "2025-01-20",
  "image": "assets/images/blog/retail-analytics-future.jpg",
  "author": "Dr. Ahmed Al-Mansouri, MAIVAN Research Team"
}
```

---

## 🛠️ Service Template

### File: `data/services.json`

```json
{
  "id": "service-slug",
  "icon": "fa-icon-name",
  "title": "Service Name",
  "items": [
    "Specific deliverable or capability 1",
    "Specific deliverable or capability 2",
    "Specific deliverable or capability 3",
    "Specific deliverable or capability 4"
  ]
}
```

**Finding Icons:** Visit [FontAwesome](https://fontawesome.com/icons) and search for relevant icons. Use the class name (e.g., `fa-chart-line`, `fa-database`).

**Example:**
```json
{
  "id": "customer-analytics",
  "icon": "fa-users",
  "title": "Customer Analytics",
  "items": [
    "Customer segmentation and persona development",
    "Lifetime value (LTV) prediction",
    "Churn prediction and retention strategies",
    "Purchase behavior analysis"
  ]
}
```

---

## 🚀 Product Template

### File: `data/products.json`

```json
{
  "id": "product-slug",
  "title": "Product Name",
  "description": "One sentence describing what the product does",
  "status": "Coming Soon | Beta | Live | Internal",
  "url": "https://product.maivan.ai (or leave empty)",
  "image": "assets/images/products/product-screenshot.jpg"
}
```

**Example:**
```json
{
  "id": "retail-pulse",
  "title": "Maivan Retail Pulse",
  "description": "Real-time retail analytics dashboard with footfall tracking, sales correlation, and predictive insights.",
  "status": "Beta",
  "url": "https://pulse.maivan.ai",
  "image": "assets/images/products/retail-pulse-dashboard.jpg"
}
```

---

## ✍️ Writing Tips

### Case Studies
- **Be specific**: Use numbers and metrics
- **Tell a story**: Challenge → Approach → Impact
- **Keep it concise**: 50-100 words for summary
- **Use client language**: Avoid jargon unless necessary

### Blog Posts
- **Hook readers**: Start with a question or bold statement
- **Be timely**: Reference current trends or events
- **Add value**: Teach something actionable
- **SEO-friendly**: Use keywords naturally in title and summary

### Services
- **Be clear**: Each item should be immediately understandable
- **Be specific**: "Customer segmentation" not "Data analysis"
- **Use action words**: Start with verbs when possible
- **Limit to 4-6 items**: Keep it scannable

### Products
- **Focus on benefits**: What problem does it solve?
- **Be honest about status**: Don't oversell "Coming Soon" products
- **Keep it short**: One punchy sentence

---

## 📊 Content Checklist

Before publishing new content, check:

- [ ] All required fields are filled
- [ ] Images are optimized (< 500KB)
- [ ] No typos or grammar errors
- [ ] Links/paths are correct
- [ ] Content aligns with MAIVAN brand voice (professional, data-driven, innovative)
- [ ] Metrics and claims are accurate
- [ ] Client confidentiality is maintained (use "Leading GCC Retailer" if needed)

---

## 🎨 Brand Voice Guidelines

**MAIVAN's voice is:**
- **Professional** but not stuffy
- **Data-driven** but not robotic
- **Innovative** but not buzzword-heavy
- **Confident** but not arrogant

**Do:**
- Use specific numbers and metrics
- Reference real technologies (PostGIS, Python, Azure)
- Highlight UAE/GCC context
- Focus on business impact

**Don't:**
- Use vague claims ("best in class", "world-leading")
- Overuse AI buzzwords
- Make unsubstantiated promises
- Reveal client confidential information

---

Need help? Check `README.md` for technical instructions on adding images and deploying content.
