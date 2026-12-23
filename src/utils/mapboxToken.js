// Mapbox public token. Set NEXT_PUBLIC_MAPBOX_TOKEN in .env.local and in the
// hosting environment before building; never write the token in the code.
export const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || process.env.REACT_APP_MAPBOX_TOKEN || '';
