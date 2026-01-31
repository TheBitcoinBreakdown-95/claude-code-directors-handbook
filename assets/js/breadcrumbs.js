/**
 * Breadcrumb Navigation
 * Shows current location path in the handbook
 */

// Page title mapping for breadcrumbs
const pageTitles = {
    'home': 'Home',
    'mindset': 'Director\'s Mindset',
    'foundations': 'Project Foundations',
    'communication': 'Communication Toolkit',
    'workflows': 'Systematic Workflows',
    'troubleshooting': 'Troubleshooting Guide',
    'project-types': 'Project Type Patterns',
    'reference': 'Reference Library',
    'resources': 'Resources & Learning'
};

// Create breadcrumb HTML
function createBreadcrumbs(currentPage) {
    if (currentPage === 'home') {
        return ''; // No breadcrumbs on home page
    }

    const breadcrumbs = document.createElement('div');
    breadcrumbs.className = 'breadcrumbs';

    const pageTitle = pageTitles[currentPage] || 'Page';

    breadcrumbs.innerHTML = `
        <nav aria-label="Breadcrumb">
            <ol>
                <li><a href="../index.html">🏠 Home</a></li>
                <li><span class="breadcrumb-separator">›</span></li>
                <li class="current">${pageTitle}</li>
            </ol>
        </nav>
    `;

    return breadcrumbs;
}

// Insert breadcrumbs on page load
document.addEventListener('DOMContentLoaded', () => {
    const currentPage = document.body.dataset.page || 'home';

    if (currentPage !== 'home') {
        const breadcrumbs = createBreadcrumbs(currentPage);
        const mainContent = document.querySelector('.content');

        if (mainContent && breadcrumbs) {
            mainContent.insertBefore(breadcrumbs, mainContent.firstChild);
        }
    }
});
