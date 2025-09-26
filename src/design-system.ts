// Central place to import and register all design system web components.
// Adjust import paths depending on how the package exposes individual components.
// For now we import the root which should self-register custom elements.
import '@dvag/dfs-design-system';

// (Optional) expose a ready promise if consumers want to await registration.
export const designSystemReady = (function ensureCustomElementsReady() {
  if (document.readyState === 'loading') {
    return new Promise<void>((resolve) => {
      window.addEventListener('DOMContentLoaded', () => resolve());
    });
  }
  return Promise.resolve();
})();
