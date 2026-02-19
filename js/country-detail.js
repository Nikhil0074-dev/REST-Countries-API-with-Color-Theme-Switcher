// Country Detail Page Logic
(function() {
    // Check if we're on the detail page
    const countryDetail = document.getElementById('country-detail');
    const loading = document.getElementById('loading');
    const errorMessage = document.getElementById('error-message');
    const backBtn = document.getElementById('back-btn');
    const retryBtn = document.getElementById('retry-btn');

    // Get country name from URL parameter
    function getCountryNameFromURL() {
        const params = new URLSearchParams(window.location.search);
        return params.get('country');
    }

    // Render country detail
    function renderCountryDetail(country) {
        const data = getCountryDisplayData(country);
        
        const html = `
            <div class="country-detail-flag-container">
                <img src="${data.flags.svg}" alt="${data.name} Flag" class="country-detail-flag">
            </div>
            <div class="country-detail-info">
                <h1>${data.name}</h1>
                <div class="country-detail-grid">
                    <div class="detail-column">
                        <div class="detail-item">
                            <strong>Native Name:</strong> ${data.nativeName}
                        </div>
                        <div class="detail-item">
                            <strong>Population:</strong> ${data.population}
                        </div>
                        <div class="detail-item">
                            <strong>Region:</strong> ${data.region}
                        </div>
                        <div class="detail-item">
                            <strong>Subregion:</strong> ${data.subregion}
                        </div>
                        <div class="detail-item">
                            <strong>Capital:</strong> ${data.capital}
                        </div>
                    </div>
                    <div class="detail-column">
                        <div class="detail-item">
                            <strong>Top Level Domain:</strong> ${data.topLevelDomain}
                        </div>
                        <div class="detail-item">
                            <strong>Currencies:</strong> ${data.currencies}
                        </div>
                        <div class="detail-item">
                            <strong>Languages:</strong> ${data.languages}
                        </div>
                    </div>
                </div>
                ${data.borders.length > 0 ? `
                    <div class="border-countries">
                        <h3>Border Countries:</h3>
                        <div class="border-buttons">
                            ${data.borders.map(border => `
                                <button class="border-btn" data-country-code="${border}">${border}</button>
                            `).join('')}
                        </div>
                    </div>
                ` : ''}
            </div>
        `;
        
        countryDetail.innerHTML = html;
        
        // Add event listeners to border buttons
        const borderButtons = document.querySelectorAll('.border-btn');
        borderButtons.forEach(btn => {
            btn.addEventListener('click', async () => {
                const countryCode = btn.dataset.countryCode;
                try {
                    const borderCountry = await fetchCountryByCode(countryCode);
                    window.location.href = `country.html?country=${encodeURIComponent(borderCountry.name.common)}`;
                } catch (error) {
                    console.error('Error loading border country:', error);
                }
            });
        });
        
        // Update page title
        document.title = `${data.name} - REST Countries API`;
    }

    // Load country details
    async function loadCountryDetail() {
        const countryName = getCountryNameFromURL();
        
        if (!countryName) {
            showError('No country specified');
            return;
        }
        
        try {
            showLoading();
            const country = await fetchCountryByName(countryName);
            hideLoading();
            renderCountryDetail(country);
        } catch (error) {
            hideLoading();
            showError('Failed to load country details. Please try again.');
        }
    }

    // Show/hide loading
    function showLoading() {
        loading.classList.remove('hidden');
        countryDetail.classList.add('hidden');
        errorMessage.classList.add('hidden');
    }

    function hideLoading() {
        loading.classList.add('hidden');
        countryDetail.classList.remove('hidden');
    }

    // Show error
    function showError(message) {
        errorMessage.classList.remove('hidden');
        countryDetail.classList.add('hidden');
        loading.classList.add('hidden');
        errorMessage.querySelector('p').textContent = message;
    }

    // Initialize
    if (countryDetail) {
        loadCountryDetail();
        
        // Back button
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                window.history.back();
            });
        }
        
        // Retry button
        if (retryBtn) {
            retryBtn.addEventListener('click', loadCountryDetail);
        }
    }
})();
