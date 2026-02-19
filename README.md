# REST Countries API with Color Theme Switcher

A front-end application that integrates with the REST Countries API to dynamically fetch and display country data. This project focuses on API integration, JavaScript logic, dynamic routing, state management, theme switching (Light/Dark mode), responsive design, and clean UI/UX.

## Features

- **View All Countries**: Fetch and display all countries from the REST Countries API
- **Search**: Real-time search input to filter countries by name (case-insensitive)
- **Filter by Region**: Dropdown filter for Africa, Americas, Asia, Europe, and Oceania
- **Country Detail Page**: View detailed information including:
  - Flag
  - Native name
  - Population
  - Region
  - Subregion
  - Capital
  - Top-level domain
  - Currencies
  - Languages
  - Border countries
- **Border Countries**: Clickable buttons to navigate to neighboring countries
- **Responsive Layout**: Mobile-first design with tablet and desktop support
- **Hover & Focus States**: Interactive buttons and cards with proper accessibility
- **Dark/Light Mode Toggle**: Theme switcher with localStorage persistence and smooth transitions

## Project Structure

```
rest-countries/
├── index.html          # Homepage with country grid
├── country.html       # Country detail page
├── css/
│   └── styles.css     # All styles with CSS variables for theming
└── js/
    ├── api.js         # API fetching functions
    ├── main.js        # Homepage logic
    ├── country-detail.js # Detail page logic
    ├── search.js      # Search functionality with debouncing
    ├── filter.js      # Region filter functionality
    └── theme.js       # Dark/Light mode toggle
```

## Technology Stack

- **HTML5**: Semantic HTML structure
- **CSS3**: Modern CSS with variables, flexbox, grid, and animations
- **JavaScript (ES6+)**: Vanilla JavaScript with async/await, fetch API, and modules
- **REST Countries API**: https://restcountries.com/v3.1/

## How to Run

Because this project uses the Fetch API to call the REST Countries API, you need to run it through a local web server (not by double-clicking the HTML file) to avoid CORS issues.

### Option 1: Python

If you have Python installed:

```
bash
cd rest-countries
python -m http.server 8000
```

Then open http://localhost:8000 in your browser

### Option 2: Node.js

If you have Node.js installed:

```
bash
cd rest-countries
npx serve
```

Then open the URL shown in the terminal (usually http://localhost:3000)

### Option 3: VS Code Live Server

If you're using VS Code:

1. Open the rest-countries folder in VS Code
2. Install the "Live Server" extension
3. Right-click index.html and select "Open with Live Server"

## API Endpoints Used

- **Get all countries**: `https://restcountries.com/v3.1/all`
- **Get country by name**: `https://restcountries.com/v3.1/name/{name}`
- **Get country by code**: `https://restcountries.com/v3.1/alpha/{code}`

## Key Concepts Covered

- API integration with Fetch/Axios
- Async/Await for asynchronous operations
- JSON handling
- DOM manipulation
- Event handling
- Local storage for theme persistence
- CSS variables for theming
- Responsive design
- Accessibility best practices

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Credits

- REST Countries API: https://restcountries.com/
- Font Awesome: https://fontawesome.com/

## License

MIT License
