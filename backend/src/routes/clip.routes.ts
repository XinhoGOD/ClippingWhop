import { Router } from 'express';
import * as clipController from '../controllers/clip.controller';

const router = Router();

router.get('/:id', clipController.getClipById);
router.post('/:id/process', clipController.processClip);
router.delete('/:id', clipController.deleteClip);
router.get('/:id/download', clipController.downloadClip);

export default router;
