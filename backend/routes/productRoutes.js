import { Router } from 'express';
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../controllers/productController.js';
import { requireDemoAdmin } from '../middleware/adminAuth.js';
import { validateProductPayload } from '../middleware/validateProduct.js';

const router = Router();

router.get('/', getProducts);
router.get('/:id', getProductById);
router.post('/', requireDemoAdmin, validateProductPayload('create'), createProduct);
router.put('/:id', requireDemoAdmin, validateProductPayload('update'), updateProduct);
router.delete('/:id', requireDemoAdmin, deleteProduct);

export default router;
