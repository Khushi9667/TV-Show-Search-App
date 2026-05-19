# TV Show Search App

A simple, responsive web application that allows users to search for TV shows and view basic details like title, rating, genres, and language. The app fetches real-time data using the [TVMaze API](https://www.tvmaze.com/api).

## Features

- **Real-Time Search:** Instantly search for any TV show by title.
- **Show Information:** Displays the show's promotional image, title, star rating, genres, and language.
- **Responsive Design:** Beautifully scales to fit both desktop and mobile screens, thanks to CSS Grid and Flexbox.
- **Dynamic Content Generation:** Uses Vanilla JavaScript to parse JSON data and dynamically create HTML elements.

## Technologies Used

- **HTML5:** Semantic structure.
- **CSS3:** Styling, CSS Grid, Flexbox, media queries for responsiveness.
- **JavaScript (ES6+):** DOM manipulation, event handling, asynchronous fetching (`async/await`).
- **Axios:** Promise-based HTTP client for the browser to interact with the TVMaze API.

## API Reference

The app uses the publicly available TVMaze API endpoint for show search:
```
http://api.tvmaze.com/search/shows?q=:query
```

## Getting Started

### Installation & Execution

1. Clone or download this repository to your local machine.
2. Navigate to the project folder.
3. Open the `index.html` file in your preferred web browser.
   - *Alternatively*, if you use an editor like VS Code, you can use the "Live Server" extension to run the app.

## Usage

1. Open the app in your browser.
2. Enter the name of a TV show in the search bar (e.g., "Breaking Bad", "Friends").
3. Click the **Search** button.
4. Browse the results displayed in the grid below the search bar!

<p align="center">
  <img src="tv_show_search.png" width="800"alt="tv_show_search">
</p>
