"use strict";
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
    },
    {
        id: 3,
        title: "Clean Architecture in Java Spring Boot applications",
        theme: "software-engineering",
        themeLabel: "Software Engineering",
        date: "2023-11-02",
        content: "Analyzing how to properly decouple business logic from framework-specific code in Spring Boot to adhere strictly to Clean Architecture principles."
    },
    {
        id: 4,
        title: "Service Mesh: Istio vs Linkerd performance implications",
        theme: "cloud",
        themeLabel: "Cloud",
        date: "2023-11-05",
        content: "Investigating the resource overhead and latency introduced by different service mesh implementations in a highly loaded cluster environment."
    }
];
const ideasListElement = document.getElementById('ideas-list');
const themeFilter = document.getElementById('theme-filter');
const sortDate = document.getElementById('sort-date');
function renderIdeas(filteredAndSortedIdeas) {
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
function updateIdeas() {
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
            return dateB - dateA;
        }
        else {
            return dateA - dateB;
        }
    });
    renderIdeas(processedIdeas);
}
// Event Listeners
themeFilter.addEventListener('change', updateIdeas);
sortDate.addEventListener('change', updateIdeas);
// Initial Render
updateIdeas();
//# sourceMappingURL=script.js.map