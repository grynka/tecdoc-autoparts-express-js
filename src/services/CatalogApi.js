import axios from 'axios';

const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY;
const RAPIDAPI_HOST = process.env.RAPIDAPI_HOST || 'tecdoc-catalog.p.rapidapi.com';
const BASE = `https://${RAPIDAPI_HOST}`;

if (!RAPIDAPI_KEY) {
  console.warn('Warning: RAPIDAPI_KEY is not set. Add it to your .env file.');
}

export default class CatalogApi {
  constructor({ langId = Number(process.env.DEFAULT_LANG || 1), countryId = Number(process.env.DEFAULT_COUNTRY || 62) } = {}) {
    this.langId = langId;
    this.countryId = countryId;
    this.client = axios.create({
      baseURL: BASE,
      headers: {
        'x-rapidapi-key': RAPIDAPI_KEY,
        'x-rapidapi-host': RAPIDAPI_HOST,
        'Content-Type': 'application/json'
      },
      timeout: 15000
    });
  }

  async request(path, params = {}) {
    try {
      const res = await this.client.get(path, { params });
      return res.data;
    } catch (err) {
      const message = err?.response?.data || err.message;
      throw new Error(`CatalogApi request failed: ${message}`);
    }
  }

  async getManufacturers(query = {}) {
    return this.request('/getManufacturers', { langId: this.langId, ...query });
  }

  async getModels(manufacturerId, query = {}) {
    return this.request('/getModelsByManufacturer', { manufacturerId, langId: this.langId, ...query });
  }

  async getTypes(modelId, query = {}) {
    return this.request('/getVehicleTypes', { modelId, langId: this.langId, ...query });
  }

  async getCategories(query = {}) {
    return this.request('/getAllCategories', { langId: this.langId, ...query });
  }

  async getArticles(filter = {}) {
    return this.request('/getArticles', { langId: this.langId, countryId: this.countryId, ...filter });
  }
}