// Main JavaScript - Homepage Logic
(function() {
    const countriesGrid = document.getElementById('countries-grid');
    const loading = document.getElementById('loading');
    const errorMessage = document.getElementById('error-message');
    const retryBtn = document.getElementById('retry-btn');

    let allCountries = [];
    let filteredCountries = [];

    // Initialize the application
    async function init() {
        try {
            showLoading();
            allCountries = await fetchAllCountries();
            hideLoading();
            renderCountries(allCountries);
            filteredCountries = [...allCountries];
        } catch (error) {
            console.error('Error loading countries:', error);
            hideLoading();
            showError('Failed to load countries. Please try again.');
        }
    }

    // Render country cards
    function renderCountries(countries) {
        if (countries.length === 0) {
            countriesGrid.innerHTML = `
                <div class="no-results" style="grid-column: 1 / -1; text-align: center; padding: 2rem;">
                    <p>No countries found matching your criteria.</p>
                </div>
            `;
            return;
        }

        const html = countries.map(country => {
            const data = getCountryDisplayData(country);
            return `
                <article class="country-card" tabindex="0" data-country-name="${data.name}">
                    <img src="${data.flags.svg}" alt="${data.name} Flag" class="country-flag" loading="lazy">
                    <div class="country-info">
                        <h2 class="country-name">${data.name}</h2>
                        <div class="country-details">
                            <p class="country-detail-item"><span>Population:</span> ${data.population}</p>
                            <p class="country-detail-item"><span>Region:</span> ${data.region}</p>
                            <p class="country-detail-item"><span>Capital:</span> ${data.capital}</p>
                        </div>
                    </div>
                </article>
            `;
        }).join('');

        countriesGrid.innerHTML = html;

        // Add click and keyboard event listeners to cards
        const cards = document.querySelectorAll('.country-card');
        cards.forEach(card => {
            card.addEventListener('click', () => {
                const countryName = card.dataset.countryName;
                window.location.href = `country.html?country=${encodeURIComponent(countryName)}`;
            });

            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const countryName = card.dataset.countryName;
                    window.location.href = `country.html?country=${encodeURIComponent(countryName)}`;
                }
            });
        });
    }

    // Filter countries based on search term and region
    function filterCountries(searchTerm, region) {
        filteredCountries = allCountries.filter(country => {
            const matchesSearch = searchTerm === '' || 
                country.name.common.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (country.name.official && country.name.official.toLowerCase().includes(searchTerm.toLowerCase()));
            
            const matchesRegion = region === '' || country.region === region;
            
            return matchesSearch && matchesRegion;
        });

        renderCountries(filteredCountries);
    }

    // Show/hide loading
    function showLoading() {
        loading.classList.remove('hidden');
        countriesGrid.classList.add('hidden');
        errorMessage.classList.add('hidden');
    }

    function hideLoading() {
        loading.classList.add('hidden');
        countriesGrid.classList.remove('hidden');
    }

    // Show error
    function showError(message) {
        errorMessage.classList.remove('hidden');
        countriesGrid.classList.add('hidden');
        loading.classList.add('hidden');
        errorMessage.querySelector('p').textContent = message;
    }

    // Event listeners for search and filter
    document.addEventListener('countrySearch', (e) => {
        const regionSelect = document.getElementById('region-filter');
        const currentRegion = regionSelect ? regionSelect.value : '';
        filterCountries(e.detail.searchTerm, currentRegion);
    });

    document.addEventListener('regionFilter', (e) => {
        const searchInput = document.getElementById('search-input');
        const currentSearch = searchInput ? searchInput.value : '';
        filterCountries(currentSearch, e.detail.region);
    });

    // Retry button
    if (retryBtn) {
        retryBtn.addEventListener('click', init);
    }

    // Initialize on page load
    if (countriesGrid) {
        init();
    }
})();
