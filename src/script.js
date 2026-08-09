/**
 * @typedef {Object} Idea
 * @property {number} id
 * @property {string} title
 * @property {string} theme
 * @property {string} themeLabel
 * @property {string} date
 * @property {string} content
 */

/** @type {Idea[]} */
const ideas = [
    {
        id: 1,
        title: "How to effectively implement TDD in a Go microservice?",
        theme: "tdd",
        themeLabel: "TDD",
        date: "2023-10-26",
        content: "Exploring the best practices for setting up test suites in Go, mocking external dependencies, and ensuring high test coverage without compromising development speed."
    },
    {
        id: 2,
        title: "Kubernetes Operator Pattern vs Helm Charts",
        theme: "cloud",
        themeLabel: "Cloud",
        date: "2023-10-20",
        content: "When should we choose to build a custom Kubernetes Operator instead of just using complex Helm charts? Looking into the trade-offs regarding maintainability and automation."
    }
];

/** @type {HTMLUListElement | null} */
const ideasListElement = /** @type {HTMLUListElement | null} */ (document.getElementById('ideas-list'));
/** @type {HTMLSelectElement | null} */
const themeFilter = /** @type {HTMLSelectElement | null} */ (document.getElementById('theme-filter'));
/** @type {HTMLSelectElement | null} */
const sortDate = /** @type {HTMLSelectElement | null} */ (document.getElementById('sort-date'));

/**
 * @this {any}
 * @returns {any}
 */
function getLocalServer() {
  console.log("Calling local server...")
  return this.http.get('http://localhost:1323', {headers:{}}).map((/** @type {any} */ response) => {
    return response.json()
  })
}

/**
 * @param {Idea[]} filteredAndSortedIdeas
 * @returns {void}
 */
function renderIdeas(filteredAndSortedIdeas) {
    if (!ideasListElement) return;
    ideasListElement.innerHTML = '';

    if (filteredAndSortedIdeas.length === 0) {
        ideasListElement.innerHTML = '<li><p>No ideas found for the selected theme.</p></li>';
        return;
    }

    filteredAndSortedIdeas.forEach(idea => {
        const li = document.createElement('li');
        li.className = 'idea-item';

        li.innerHTML = `
            <div class="idea-meta">
                <span class="idea-theme">${idea.themeLabel}</span>
                <span class="idea-date">${idea.date}</span>
            </div>
            <div class="idea-content">
                <h3>${idea.title}</h3>
                <p>${idea.content}</p>
            </div>
        `;
        ideasListElement.appendChild(li);
    });
}

/**
 * @returns {void}
 */
function updateIdeas() {
    if (!themeFilter || !sortDate) return;
    const selectedTheme = themeFilter.value;
    const selectedSort = sortDate.value;

    let processedIdeas = ideas;

    // Filter
    if (selectedTheme !== 'all') {
        processedIdeas = processedIdeas.filter(idea => idea.theme === selectedTheme);
    }

    // Sort
    processedIdeas.sort((a, b) => {
        const dateA = new Date(a.date);
        const dateB = new Date(b.date);

        if (selectedSort === 'newest') {
            return dateB.getTime() - dateA.getTime();
        } else {
            return dateA.getTime() - dateB.getTime();
        }
    });

    renderIdeas(processedIdeas);
    console.log(getLocalServer());
}

// Event Listeners
if (themeFilter) {
    themeFilter.addEventListener('change', updateIdeas);
}
if (sortDate) {
    sortDate.addEventListener('change', updateIdeas);
}

// Initial Render
updateIdeas();
