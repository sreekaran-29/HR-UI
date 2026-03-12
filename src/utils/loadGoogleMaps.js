let isLoaded = false;
let isLoading = false;
let callbacks = [];

export function loadGoogleMaps(apiKey, callback) {
  if (isLoaded) {
    callback();
    return;
  }

  callbacks.push(callback);

  if (isLoading) return;
  isLoading = true;

  const script = document.createElement("script");
  script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyD2NYPuLVfm7pJbrM95Afuj-CPZf2QATUk`;
  script.async = true;
  script.defer = true;

  script.onload = () => {
    isLoaded = true;
    callbacks.forEach(cb => cb());
    callbacks = [];
  };

  document.body.appendChild(script);
}
