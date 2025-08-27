const form = document.querySelector('#searchForm');
form.addEventListener('submit', async function (e) {
    e.preventDefault();
    const searchTerm = form.elements.query.value;
    const config = { params: { q: searchTerm } }
    const res = await axios.get(`http://api.tvmaze.com/search/shows`, config);
    makeImages(res.data);
    form.elements.query.value = '';
});

const makeImages = (shows) => {
    const container = document.querySelector('#results');
    container.innerHTML = '';  

    let index = 1;
    for (let result of shows) {
        const show = result.show;
        if (show.image) {
            const card = document.createElement('div');
            card.classList.add('show-card');

            const img = document.createElement('IMG');
            img.src = show.image.medium;

            const title = document.createElement('h3');
            title.innerHTML = `${index}. ${show.name}`;
            index++;

            const rating = document.createElement('div');
            rating.classList.add('rating');
            const avgRating = show.rating?.average ?? 0;
            const stars = Math.round(avgRating / 2); 
            rating.innerHTML = '⭐'.repeat(stars) + '☆'.repeat(5 - stars);

            const genres = document.createElement('p');
            genres.innerHTML = `<strong>Genres:</strong> ${show.genres?.join(", ") || "N/A"}`;

            const language = document.createElement('p');
            language.innerHTML = `<strong>Language:</strong> ${show.language}`;

            card.append(img, title, rating, genres, language);
            container.append(card);
        }
    }
}
