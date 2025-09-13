import CatalogApi from '../services/CatalogApi.js';
const api = new CatalogApi();

export async function listTypes(req, res) {
  try {
    const { modelId } = req.params;
    if (!modelId) return res.status(400).json({ ok: false, error: 'modelId required' });
    const data = await api.getTypes(modelId);
    res.json({ ok: true, data });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
}
