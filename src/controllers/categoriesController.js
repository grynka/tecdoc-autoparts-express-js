import CatalogApi from '../services/CatalogApi.js';
const api = new CatalogApi();

export async function listCategories(req, res) {
  try {
    const data = await api.getCategories();
    res.json({ ok: true, data });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
}
