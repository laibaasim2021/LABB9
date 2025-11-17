// Working Free News API (No Key Needed)

const API_URL = "https://api.spaceflightnewsapi.net/v4/articles";

async function loadNews() {
    const container = document.getElementById("newsContainer");

    try {
        const response = await fetch(API_URL);
        const data = await response.json();

        container.innerHTML = ""; // Clear content

        data.results.forEach(news => {
            const card = `
                <div class="card">
                    <img src="${news.image_url}" alt="news">
                    <h3>${news.title}</h3>
                    <p>${news.summary.slice(0, 150)}...</p>
                    <a href="${news.url}" target="_blank">Read Full Article</a>
                </div>
            `;
            container.innerHTML += card;
        });

    } catch (error) {
        container.innerHTML = "<p>Error loading news.</p>";
        console.error(error);
    }
}

loadNews();
