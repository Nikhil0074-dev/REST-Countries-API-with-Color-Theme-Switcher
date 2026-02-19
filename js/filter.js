// Region Filter Functionality
(function() {
    const regionFilter = document.getElementById('region-filter');
    
    // Handle region filter change
    function handleRegionChange(event) {
        const region = event.target.value;
        
        // Dispatch custom event for other modules to handle
        const filterEvent = new CustomEvent('regionFilter', {
            detail: { region }
        });
        document.dispatchEvent(filterEvent);
    }
    
    if (regionFilter) {
        regionFilter.addEventListener('change', handleRegionChange);
    }
    
    // Export function for programmatic filtering
    window.filterByRegion = function(region) {
        if (regionFilter) {
            regionFilter.value = region;
            handleRegionChange({ target: { value: region } });
        }
    };
    
    // Clear filter
    window.clearRegionFilter = function() {
        if (regionFilter) {
            regionFilter.value = '';
            handleRegionChange({ target: { value: '' } });
        }
    };
})();
