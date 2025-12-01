import { Router } from 'express';
import {
  uploadContacts,
  listContacts,
  updateTags,
  updateFollowUp
} from '../controllers/contactController.js';
import { protect, authorize } from '../middlewares/authMiddleware.js';
import { upload } from '../middlewares/uploadMiddleware.js';

const router = Router();

router.use(protect);

router.post('/upload', authorize('admin', 'agent'), upload.single('file'), uploadContacts);
router.get('/', listContacts);
router.put('/:id/tags', authorize('admin', 'agent'), updateTags);
router.put('/:id/followup', authorize('admin', 'agent'), updateFollowUp);

export default router;

