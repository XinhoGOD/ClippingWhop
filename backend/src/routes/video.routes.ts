import { Router } from 'express';
import * as videoController from '../controllers/video.controller';
import { upload } from '../middleware/upload';

const router = Router();

router.post('/upload', upload.single('video'), videoController.uploadVideo);
router.get('/:id', videoController.getVideoById);
router.post('/:id/analyze', videoController.analyzeVideo);
router.delete('/:id', videoController.deleteVideo);

export default router;
