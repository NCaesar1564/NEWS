import express from "express"
import * as  CategoryController from '../controller/category'
const router = express.Router()

router.get('/', CategoryController.GetAllCategory)
router.get('/nohide', CategoryController.GetCategoryActive)
router.get('/hide', CategoryController.GetCategoryInActive)
router.get('/:id', CategoryController.GetCategoryById)
router.post('/', CategoryController.CreateCategory)
router.put('/state/:id', CategoryController.UpdateState)
router.put('/:id', CategoryController.UpdateCategory)
router.delete('/:id', CategoryController.DeleteCategory)

export default router
