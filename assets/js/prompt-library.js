/**
 * Interactive Prompt Library
 * Loads, filters, and displays prompts with copy functionality
 */

let promptsData = null;
let currentCategory = 'all';
let searchTerm = '';

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    loadPrompts();
    setupEventListeners();
});

// Load prompts from JSON
async function loadPrompts() {
    try {
        const response = await fetch('../assets/data/prompts-essential.json');
        promptsData = await response.json();
        renderCategoryFilters();
        renderPrompts();
    } catch (error) {
        console.error('Error loading prompts:', error);
        document.getElementById('prompt-library-content').innerHTML =
            '<p class="text-center">Error loading prompts. Please refresh the page.</p>';
    }
}

// Setup event listeners
function setupEventListeners() {
    const searchInput = document.getElementById('prompt-search');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchTerm = e.target.value.toLowerCase();
            renderPrompts();
        });
    }
}

// Render category filter buttons
function renderCategoryFilters() {
    const filtersContainer = document.getElementById('category-filters');
    if (!filtersContainer || !promptsData) return;

    let html = '<button class="btn btn-outline active" data-category="all">All</button>';

    promptsData.categories.forEach(category => {
        html += `
            <button class="btn btn-outline" data-category="${category.id}">
                ${category.icon} ${category.name}
            </button>
        `;
    });

    filtersContainer.innerHTML = html;

    // Add click listeners to filter buttons
    filtersContainer.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Update active state
            filtersContainer.querySelectorAll('button').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');

            // Update category and re-render
            currentCategory = e.target.dataset.category;
            renderPrompts();
        });
    });
}

// Render prompts based on filters
function renderPrompts() {
    const container = document.getElementById('prompt-library-content');
    if (!container || !promptsData) return;

    // Filter categories
    let categoriesToShow = promptsData.categories;
    if (currentCategory !== 'all') {
        categoriesToShow = promptsData.categories.filter(cat => cat.id === currentCategory);
    }

    // Filter by search term
    if (searchTerm) {
        categoriesToShow = categoriesToShow.map(category => {
            const filteredPrompts = category.prompts.filter(prompt => {
                return (
                    prompt.title.toLowerCase().includes(searchTerm) ||
                    prompt.scenario.toLowerCase().includes(searchTerm) ||
                    prompt.prompt.toLowerCase().includes(searchTerm)
                );
            });

            return filteredPrompts.length > 0
                ? { ...category, prompts: filteredPrompts }
                : null;
        }).filter(cat => cat !== null);
    }

    // Render
    if (categoriesToShow.length === 0) {
        container.innerHTML = '<p class="text-center">No prompts found matching your search.</p>';
        return;
    }

    let html = '';
    categoriesToShow.forEach(category => {
        html += renderCategory(category);
    });

    container.innerHTML = html;

    // Add copy button listeners
    setupCopyButtons();
}

// Render a single category
function renderCategory(category) {
    let html = `
        <div class="prompt-category mb-lg">
            <h4>${category.icon} ${category.name}</h4>
            <div class="accordion mt-md">
    `;

    category.prompts.forEach((prompt, index) => {
        const promptId = `prompt-${category.id}-${index}`;
        html += `
            <div class="accordion-item">
                <div class="accordion-header" data-target="${promptId}">
                    <h4>${prompt.title}</h4>
                    <span class="accordion-icon">▼</span>
                </div>
                <div class="accordion-content" id="${promptId}">
                    <div class="accordion-body">
                        <p><strong>Scenario:</strong> ${prompt.scenario}</p>
                        <div class="code-block" style="position: relative;">
                            <button class="copy-btn" data-prompt-id="${promptId}">Copy</button>
                            <pre><code>${escapeHtml(prompt.prompt)}</code></pre>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });

    html += `
            </div>
        </div>
    `;

    return html;
}

// Setup copy button listeners
function setupCopyButtons() {
    // Accordion headers
    document.querySelectorAll('.accordion-header').forEach(header => {
        header.addEventListener('click', () => {
            const targetId = header.dataset.target;
            const item = header.closest('.accordion-item');
            const content = document.getElementById(targetId);

            // Toggle active state
            const isActive = item.classList.contains('active');
            item.classList.toggle('active');

            // Animate content height
            if (isActive) {
                content.style.maxHeight = null;
            } else {
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });

    // Copy buttons
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            e.stopPropagation(); // Prevent accordion toggle

            const promptId = btn.dataset.promptId;
            const content = document.getElementById(promptId);
            const codeBlock = content.querySelector('code');
            const text = codeBlock.textContent;

            try {
                await navigator.clipboard.writeText(text);

                // Visual feedback
                const originalText = btn.textContent;
                btn.textContent = 'Copied!';
                btn.classList.add('copied');

                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.classList.remove('copied');
                }, 2000);
            } catch (error) {
                console.error('Failed to copy:', error);
                btn.textContent = 'Failed';
                setTimeout(() => {
                    btn.textContent = 'Copy';
                }, 2000);
            }
        });
    });
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}
