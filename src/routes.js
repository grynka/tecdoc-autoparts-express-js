import express from 'express';
import { listManufacturers } from './controllers/manufacturersController.js';
import { listModels } from './controllers/modelsController.js';
import { listTypes } from './controllers/typesController.js';
import { listCategories } from './controllers/categoriesController.js';
import { listArticles } from './controllers/articlesController.js';

const router = express.Router();

router.get('/manufacturers', listManufacturers);
router.get('/manufacturers/:manufacturerId/models', listModels);
router.get('/models/:modelId/types', listTypes);
router.get('/categories', listCategories);
router.get('/articles', listArticles);

export default router;
