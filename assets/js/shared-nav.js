/**
 * Shared Navigation Component
 * Provides consistent navigation across all pages
 */

// Generate navigation HTML
function createNavigation(currentPage = 'home') {
    const nav = document.createElement('nav');
    nav.className = 'main-nav';

    const navLinks = [
        { id: 'home', label: 'Home', href: '../index.html' },
        { id: 'mindset', label: 'Mindset', href: 'mindset.html' },
        { id: 'foundations', label: 'Foundations', href: 'foundations.html' },
        { id: 'communication', label: 'Communication', href: 'communication.html' },
        { id: 'workflows', label: 'Workflows', href: 'workflows.html' },
        { id: 'troubleshooting', label: 'Troubleshooting', href: 'troubleshooting.html' },
        { id: 'project-types', label: 'Project Types', href: 'project-types.html' },
        { id: 'reference', label: 'Reference', href: 'reference.html' },
        { id: 'resources', label: 'Resources', href: 'resources.html' }
    ];

    nav.innerHTML = `
        <div class="nav-container">
            <div class="nav-brand">Director's Handbook</div>
            <ul class="nav-links">
                ${navLinks.map(link => `
                    <li>
                        <a href="${link.href}" ${link.id === currentPage ? 'class="active"' : ''}>
                            ${link.label}
                        </a>
                    </li>
                `).join('')}
            </ul>
        </div>
    `;

    return nav;
}

// Insert navigation on page load
document.addEventListener('DOMContentLoaded', () => {
    // Get current page from data attribute on body
    const currentPage = document.body.dataset.page || 'home';

    // Create and insert navigation
    const nav = createNavigation(currentPage);
    document.body.insertBefore(nav, document.body.firstChild);
});
