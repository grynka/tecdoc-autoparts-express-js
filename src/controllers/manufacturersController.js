import CatalogApi from '../services/CatalogApi.js';

const api = new CatalogApi();

export async function listManufacturers(req, res) {
  try {
    const { q, page, pageSize } = req.query;
    const params = {};
    if (q) params.search = q;
    if (page) params.page = page;
    if (pageSize) params.pageSize = pageSize;

    const data = await api.getManufacturers(params);
    res.json({ ok: true, data });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
}
