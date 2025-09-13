# TecDoc AutoParts Catalog - Express.js port

This is a minimal Express.js port of the original Symfony project. It wraps the RapidAPI TecDoc / Auto Parts Catalog endpoints and provides a simple REST API.

## Quickstart

1. Copy `.env.example` to `.env` and fill `RAPIDAPI_KEY` (and optionally `RAPIDAPI_HOST`).
2. `npm install`
3. `npm run dev` or `npm start`
4. API endpoints are available under `/api`:
   - `GET /api/manufacturers?q=Volkswagen`
   - `GET /api/manufacturers/:manufacturerId/models`
   - `GET /api/models/:modelId/types`
   - `GET /api/categories`
   - `GET /api/articles?typeId=123`

### Notes
- Endpoints used in `CatalogApi.js` are examples — RapidAPI/Apify providers often expose slightly different endpoint names or required parameters. Adapt the path names in `CatalogApi.request()` to match the actual API you subscribed to.
- Add caching, rate-limiting, error mapping and tests as next steps.
