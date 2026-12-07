// Clean public path for a page: '/index.html' -> '/', '/contact.html' -> '/contact'.
export const cleanPath = (p) => (p.replace(/\.html$/, '').replace(/\/index$/, '').replace(/\/$/, '') || '/');
