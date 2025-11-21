// Maivan - Dynamic Content Loader
// Edit JSON files in /data folder to update content

document.addEventListener('DOMContentLoaded', async () => {
    // Sticky Navigation Effect
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 26, 47, 0.98)';
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
        } else {
            navbar.style.background = 'rgba(10, 26, 47, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Load all dynamic content
    await loadServices();
    await loadCaseStudies();
    await loadBlogPosts();
    await loadProducts();

    // Setup email gate modal
    setupEmailGate();

    console.log('✅ Maivan Site Loaded - All content dynamically loaded from JSON');
});

// Load Services
async function loadServices() {
    try {
        const response = await fetch('data/services.json');
        const services = await response.json();
        const container = document.getElementById('services-grid');

        container.innerHTML = services.map(service => `
            <div class="service-card">
                <div class="service-icon"><i class="fas ${service.icon}"></i></div>
                <h3>${service.title}</h3>
                <ul>
                    ${service.items.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading services:', error);
    }
}

// Load Case Studies
async function loadCaseStudies() {
    try {
        const response = await fetch('data/case-studies.json');
        const cases = await response.json();
        const container = document.getElementById('case-studies-grid');

        container.innerHTML = cases.map(caseStudy => `
            <div class="case-card">
                ${caseStudy.image ? `<div class="case-image" style="background-image: url('${caseStudy.image}'); height: 200px; background-size: cover; background-position: center; border-radius: 16px 16px 0 0;"></div>` : ''}
                <div class="case-content">
                    <div class="case-sector">${caseStudy.sector}</div>
                    <h3>${caseStudy.title}</h3>
                    <p style="margin-top: 1rem; font-size: 0.9rem;">${caseStudy.summary}</p>
                    ${caseStudy.pdfReport ? `<a href="#" class="case-link" onclick="showEmailGate('${caseStudy.pdfReport}', '${caseStudy.title}'); return false;">Download Full Report &rarr;</a>` : ''}
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading case studies:', error);
    }
}

// Load Blog Posts
async function loadBlogPosts() {
    try {
        const response = await fetch('data/blog-posts.json');
        const posts = await response.json();
        const container = document.getElementById('blog-grid');

        container.innerHTML = posts.map(post => `
            <div class="blog-card">
                ${post.image ? `<div class="blog-image" style="background-image: url('${post.image}'); height: 200px; background-size: cover; background-position: center; border-radius: 16px 16px 0 0;"></div>` : ''}
                <div class="blog-content">
                    <div class="blog-cat">${post.category.toUpperCase()}</div>
                    <h3>${post.title}</h3>
                    <p style="margin-top: 1rem; font-size: 0.9rem;">${post.summary}</p>
                    <a href="blog/post.html?id=${post.id}" class="case-link">Read More &rarr;</a>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading blog posts:', error);
    }
}

// Load Products
async function loadProducts() {
    try {
        const response = await fetch('data/products.json');
        const products = await response.json();
        const container = document.getElementById('products-grid');

        container.innerHTML = products.map(product => `
            <div class="product-card">
                ${product.image ? `<div style="background-image: url('${product.image}'); height: 150px; background-size: cover; background-position: center; border-radius: 12px; margin-bottom: 1rem; opacity: 0.6;"></div>` : ''}
                <h3>${product.title}</h3>
                <p style="margin-top: 1rem; opacity: 0.8; font-size: 0.9rem;">${product.description}</p>
                <span class="badge">${product.status}</span>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading products:', error);
    }
}

// Email Gate Modal Logic
let currentPdfUrl = '';
let currentDocTitle = '';

function showEmailGate(pdfUrl, title) {
    currentPdfUrl = pdfUrl;
    currentDocTitle = title;
    document.getElementById('emailGateModal').style.display = 'flex';
}

function setupEmailGate() {
    // Close button
    document.querySelector('.close-modal').addEventListener('click', () => {
        document.getElementById('emailGateModal').style.display = 'none';
    });

    // Form submission - Email to maivanlabs@gmail.com via Formspree
    document.getElementById('emailGateForm').addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = document.getElementById('gateName').value;
        const email = document.getElementById('gateEmail').value;
        const company = document.getElementById('gateCompany').value;

        // Formspree endpoint - sends email to maivanlabs@gmail.com
        const formspreeEndpoint = 'https://formspree.io/f/xpwbvqpr';

        // Send to Formspree
        try {
            await fetch(formspreeEndpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    company: company || 'Not provided',
                    document: currentDocTitle,
                    pdfUrl: currentPdfUrl,
                    timestamp: new Date().toISOString(),
                    type: 'PDF Download Request'
                })
            });
            console.log('✅ Lead sent to maivanlabs@gmail.com');
        } catch (error) {
            console.error('❌ Error sending lead:', error);
        }

        // Show thank you message
        alert(`Thank you, ${name}!\n\nYour download will start shortly.\nWe'll send updates to: ${email}`);

        // Trigger download
        window.open(currentPdfUrl, '_blank');

        // Close modal and reset form
        document.getElementById('emailGateModal').style.display = 'none';
        document.getElementById('emailGateForm').reset();
    });

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        const modal = document.getElementById('emailGateModal');
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}
