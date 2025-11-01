import express from "express"
import * as  productController from '../controller/product'
const router = express.Router()

router.get('/', productController.GetAllProduct)
router.get('/nohide', productController.GetAllProductActive)
router.get('/hide', productController.GetAllProductInActive)
router.get('/:id', productController.GetProductById)
router.post('/', productController.CreateProduct)
router.put('/state/:id', productController.UpdateState)
router.put('/:id', productController.UpdateProduct)
router.delete('/:id', productController.DeleteProduct)

export default router
