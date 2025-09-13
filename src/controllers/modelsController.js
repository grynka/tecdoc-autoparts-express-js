import CatalogApi from '../services/CatalogApi.js';
const api = new CatalogApi();

export async function listModels(req, res) {
  try {
    const { manufacturerId } = req.params;
    if (!manufacturerId) return res.status(400).json({ ok: false, error: 'manufacturerId required' });
    const data = await api.getModels(manufacturerId);
    res.json({ ok: true, data });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
}
