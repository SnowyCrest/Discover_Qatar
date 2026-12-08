// Used whenever a remote photo fails to load, so cards never show a broken-image icon.
export const FALLBACK_IMAGE =
  'https://upload.wikimedia.org/wikipedia/en/1/14/Doha_skyline_from_the_Museum_of_Islamic_Art%2C_Doha%2C_Qatar.jpg';

// onError handler for <img>: swap to the fallback once, then give up (no loop).
export const handleImageError = (e) => {
  const img = e.currentTarget;
  if (img.dataset.fallback) {
    img.style.visibility = 'hidden';
    return;
  }
  img.dataset.fallback = '1';
  img.src = FALLBACK_IMAGE;
};

// Resolves to the first URL in the list that loads, or the fallback.
export const firstLoadable = (urls) =>
  new Promise((resolve) => {
    const tryAt = (i) => {
      if (i >= urls.length) return resolve(FALLBACK_IMAGE);
      const img = new Image();
      img.onload = () => resolve(urls[i]);
      img.onerror = () => tryAt(i + 1);
      img.src = urls[i];
    };
    tryAt(0);
  });
