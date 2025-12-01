import { Router } from 'express';
import { sendTextMessage, sendPdfMessage, getMessageLogs } from '../controllers/whatsappController.js';
import { protect, authorize } from '../middlewares/authMiddleware.js';
import { upload } from '../middlewares/uploadMiddleware.js';

const router = Router();

router.use(protect);

router.post('/send-text', authorize('admin', 'agent'), sendTextMessage);
router.post('/send-pdf', authorize('admin', 'agent'), upload.array('files', 5), sendPdfMessage);
router.get('/logs', authorize('admin', 'agent'), getMessageLogs);

export default router;

