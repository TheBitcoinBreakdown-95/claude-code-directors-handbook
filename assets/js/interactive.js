/**
 * Interactive Features
 * Handles checklists with localStorage persistence and back-to-top button
 */

// Initialize interactive features on page load
document.addEventListener('DOMContentLoaded', () => {
    initializeChecklists();
    initializeBackToTop();
    initializeAccordions();
});

// CHECKLIST FUNCTIONALITY WITH LOCALSTORAGE
function initializeChecklists() {
    const checklists = document.querySelectorAll('.checklist');

    checklists.forEach((checklist, checklistIndex) => {
        const checkboxes = checklist.querySelectorAll('input[type="checkbox"]');

        // Generate unique storage key based on page and checklist
        const currentPage = document.body.dataset.page || 'page';
        const storageKey = `checklist_${currentPage}_${checklistIndex}`;

        // Load saved state from localStorage
        const savedState = localStorage.getItem(storageKey);
        if (savedState) {
            try {
                const checkedItems = JSON.parse(savedState);
                checkedItems.forEach(index => {
                    if (checkboxes[index]) {
                        checkboxes[index].checked = true;
                        checkboxes[index].closest('li').classList.add('checked');
                    }
                });
            } catch (e) {
                console.error('Error loading checklist state:', e);
            }
        }

        // Add event listeners for checkbox changes
        checkboxes.forEach((checkbox, itemIndex) => {
            checkbox.addEventListener('change', (e) => {
                const listItem = e.target.closest('li');

                // Toggle checked class for styling
                if (e.target.checked) {
                    listItem.classList.add('checked');
                } else {
                    listItem.classList.remove('checked');
                }

                // Save state to localStorage
                saveChecklistState(checkboxes, storageKey);
            });
        });
    });
}

// Save checklist state to localStorage
function saveChecklistState(checkboxes, storageKey) {
    const checkedItems = [];

    checkboxes.forEach((checkbox, index) => {
        if (checkbox.checked) {
            checkedItems.push(index);
        }
    });

    try {
        localStorage.setItem(storageKey, JSON.stringify(checkedItems));
    } catch (e) {
        console.error('Error saving checklist state:', e);
    }
}

// BACK TO TOP BUTTON
function initializeBackToTop() {
    // Create back to top button
    const backToTop = document.createElement('div');
    backToTop.className = 'back-to-top';
    backToTop.setAttribute('aria-label', 'Back to top');
    backToTop.setAttribute('role', 'button');
    backToTop.setAttribute('tabindex', '0');
    document.body.appendChild(backToTop);

    // Show/hide based on scroll position
    let scrollTimer;
    window.addEventListener('scroll', () => {
        clearTimeout(scrollTimer);

        scrollTimer = setTimeout(() => {
            if (window.scrollY > 300) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        }, 100);
    });

    // Scroll to top on click
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Keyboard accessibility
    backToTop.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    });
}

// ACCORDION FUNCTIONALITY
function initializeAccordions() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const accordionItem = header.closest('.accordion-item');
            const accordionContent = header.nextElementSibling;
            const isActive = accordionItem.classList.contains('active');

            // Toggle active state
            accordionItem.classList.toggle('active');

            // Animate content height
            if (isActive) {
                accordionContent.style.maxHeight = null;
            } else {
                accordionContent.style.maxHeight = accordionContent.scrollHeight + 'px';
            }
        });
    });
}
