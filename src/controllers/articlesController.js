import CatalogApi from '../services/CatalogApi.js';
const api = new CatalogApi();

export async function listArticles(req, res) {
  try {
    const filters = { ...req.query };
    const data = await api.getArticles(filters);
    res.json({ ok: true, data });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
}
