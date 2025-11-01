import express from "express"
import * as  HashtagController from '../controller/hashtag'
const router = express.Router()

router.get('/', HashtagController.GetAllHashtag)
router.get('/:id', HashtagController.GetHashtagById)
router.post('/', HashtagController.CreateHashtag)
router.delete('/:id', HashtagController.DeleteCategory)

export default router
