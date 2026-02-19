// API Configuration
const API_BASE_URL = 'https://restcountries.com/v3.1';

// Cache for storing fetched data
let countriesCache = null;

// Fetch all countries from API
async function fetchAllCountries() {
    // Return cached data if available
    if (countriesCache) {
        return countriesCache;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/all?fields=name,population,region,capital,flags,borders,subregion,topLevelDomain,currencies,languages,nativeName`);
        
        if (!response.ok) {
            throw new Error('Failed to fetch countries');
        }
        
        const data = await response.json();
        
        // Sort by name for consistent ordering
        data.sort((a, b) => a.name.common.localeCompare(b.name.common));
        
        // Cache the data
        countriesCache = data;
        
        return data;
    } catch (error) {
        console.error('Error fetching countries:', error);
        throw error;
    }
}

// Fetch single country by name
async function fetchCountryByName(name) {
    try {
        const response = await fetch(`${API_BASE_URL}/name/${name}?fullText=true`);
        
        if (!response.ok) {
            throw new Error('Country not found');
        }
        
        const data = await response.json();
        return data[0];
    } catch (error) {
        console.error('Error fetching country:', error);
        throw error;
    }
}

// Fetch country by code (for border countries)
async function fetchCountryByCode(code) {
    try {
        const response = await fetch(`${API_BASE_URL}/alpha/${code}`);
        
        if (!response.ok) {
            throw new Error('Country not found');
        }
        
        const data = await response.json();
        return data[0];
    } catch (error) {
        console.error('Error fetching country by code:', error);
        throw error;
    }
}

// Format population number
function formatPopulation(population) {
    return population.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// Get country data for display
function getCountryDisplayData(country) {
    return {
        name: country.name.common,
        nativeName: country.name.nativeName ? Object.values(country.name.nativeName)[0].common : 'N/A',
        population: formatPopulation(country.population),
        region: country.region,
        subregion: country.subregion || 'N/A',
        capital: country.capital ? country.capital[0] : 'N/A',
        topLevelDomain: country.topLevelDomain ? country.topLevelDomain.join(', ') : 'N/A',
        currencies: country.currencies ? Object.values(country.currencies).map(c => c.name).join(', ') : 'N/A',
        languages: country.languages ? Object.values(country.languages).join(', ') : 'N/A',
        flags: country.flags,
        borders: country.borders || []
    };
}

// Clear cache (useful for refresh)
function clearCache() {
    countriesCache = null;
}
