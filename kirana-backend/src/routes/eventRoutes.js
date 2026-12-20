const express = require('express');
const router = express.Router();
const eventController = require('../controllers/eventController');
const { authenticate } = require('../middlewares/authMiddleware');
const { authorize } = require('../middlewares/roleMiddleware');
const { validateRequest } = require('../middlewares/validateRequest');
const { createEventSchema } = require('../validators/eventValidator');

// Public
router.get('/', eventController.getAll);
router.get('/search', eventController.search);
router.get('/recommendations', eventController.recommend);
router.get('/:id', eventController.getById);

// Protected
router.post('/', authenticate, authorize('penyelenggara', 'admin'), validateRequest(createEventSchema), eventController.create);
router.put('/:id', authenticate, authorize('penyelenggara', 'admin'), eventController.update);
router.delete('/:id', authenticate, authorize('admin'), eventController.remove);

module.exports = router;