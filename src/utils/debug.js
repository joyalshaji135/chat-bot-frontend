export const enableAPIDebug = () => {
  // Log all fetch requests
  const originalFetch = window.fetch;
  window.fetch = async function(...args) {
    console.log('Fetch request:', args);
    const response = await originalFetch.apply(this, args);
    console.log('Fetch response:', response);
    return response;
  };

  // Log all XMLHttpRequest
  const originalOpen = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function(...args) {
    console.log('XHR open:', args);
    this.addEventListener('load', function() {
      console.log('XHR response:', this.responseText);
    });
    originalOpen.apply(this, args);
  };
};

// Call this in your main file
// enableAPIDebug();