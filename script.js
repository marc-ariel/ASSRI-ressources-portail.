const resources = [
    {
        id: 1,
        title:"Cours complet sur les protocoles reseau",
        description:"Apprenez les fondamentaux des protocoles TCP/IP, UDP, HTTP,DNS,etc. avec des exemples pratiques.",
        category: "reseaux",
        tags: ["TCP/IP","HTTP","DNS"],
        thumbnail:"https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=500&q=80" ,
        url:"https://example.com/cours-reseaux"
    },
    {
        id: 2,
        title: "Guide d'administration Linux pour debutants",
        description: "Maitrisez la ligne de commande Linux, la gestion des utilisateurs, les permissions et les services essentiels.",
        category: "systeme",
        tags: ["Linux", "Bash", "SSH"],
        thumbnail: "https://images.unsplash.com/photo-16296544297299-c8506221ca97?w=500&q=80",
        url: "https://example.com/guide-linux"
    },
    {
        id: 3,
        title: "Introduction a la cryptographie et aux certificats SSL/TLS",
        description: "Comprenez comment fonctionnent le chiffrement asymetrique, les certificats numeriques et les echanges securises sur internet.",
        category: "securite",
        tags: ["Cryptographie", "SSL/TLS", "PKI"],
        thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=500&q=80",
        url: "https://example.com/crypto-ssl"
    },
    {
        id: 4,
        title: "Tutoriel Python pour l'automatisation de taches reseau",
        description: "Apprenez a utiliser Python avec des bibliotheques pour automatiser des taches reseau.",
        category: "dev",
        tags: ["Python", "Automatisation", "Netmiko"],
        thumbnail: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=500&q=80",
        url: "https://www.learnpython.org/"
    }
];

function createResourceCard(resource) {
    const card = document.createElement("article");
    card.className = "resource-card";

    const tags = resource.tags
        .map((tag) => `<span class="tag">${tag}</span>`)
        .join("");

    card.innerHTML = `
        <img src="${resource.thumbnail}" alt="${resource.title}">
        <div class="resource-card-content">
            <h3>${resource.title}</h3>
            <p>${resource.description}</p>
            <div class="tags">${tags}</div>
            <div class="footer">
                <span>${resource.category}</span>
                <a href="${resource.url}" target="_blank" rel="noopener noreferrer">Consulter</a>
            </div>
        </div>
    `;

    return card;
}

function displayResources(resourcesToDisplay) {
    const container = document.getElementById("resourcesContainer");
    container.innerHTML = "";

    if (resourcesToDisplay.length === 0) {
        container.innerHTML = '<p class="no-results">Aucune ressource trouvee.</p>';
        return;
    }

    const fragment = document.createDocumentFragment();
    resourcesToDisplay.forEach((resource) => {
        fragment.appendChild(createResourceCard(resource));
    });
    container.appendChild(fragment);
}

function filterResources() {
    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFiltrer");
    const searchTerm = searchInput.value.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const category = categoryFilter.value;

    const filteredResources = resources.filter((resource) => {
        const searchableText = `${resource.title} ${resource.description} ${resource.tags.join(" ")} ${resource.category}`
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");

        const matchesSearch = searchableText.includes(searchTerm);
        const matchesCategory = category === "" || resource.category === category;
        return matchesSearch && matchesCategory;
    });

    displayResources(filteredResources);
}

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFiltrer");

searchInput.addEventListener("input", filterResources);
categoryFilter.addEventListener("change", filterResources);

displayResources(resources);
