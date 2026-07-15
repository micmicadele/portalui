const isProduction = import.meta.env.VITE_PRODUCTION;
const api_production = import.meta.env.VITE_API_URL_PRODUCTION;
const api_development = import.meta.env.VITE_API_URL_DEVELOPMENT;

export const apiURL = isProduction == 1 ? api_production : api_development;
