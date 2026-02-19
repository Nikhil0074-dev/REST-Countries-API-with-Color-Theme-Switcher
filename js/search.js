// Search Functionality
(function() {
    const searchInput = document.getElementById('search-input');
    let debounceTimer;
    
    // Debounce function for optimized search
    function debounce(func, delay) {
        return function(...args) {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => func.apply(this, args), delay);
        };
    }
    
    // Handle search input
    function handleSearch(event) {
        const searchTerm = event.target.value.toLowerCase().trim();
        
        // Dispatch custom event for other modules to handle
        const searchEvent = new CustomEvent('countrySearch', {
            detail: { searchTerm }
        });
        document.dispatchEvent(searchEvent);
    }
    
    // Add debounced search listener
    const debouncedSearch = debounce(handleSearch, 300);
    
    if (searchInput) {
        searchInput.addEventListener('input', debouncedSearch);
    }
    
    // Export function for programmatic search
    window.searchCountries = function(term) {
        if (searchInput) {
            searchInput.value = term;
            handleSearch({ target: { value: term } });
        }
    };
    
    // Clear search
    window.clearSearch = function() {
        if (searchInput) {
            searchInput.value = '';
            handleSearch({ target: { value: '' } });
        }
    };
})();
