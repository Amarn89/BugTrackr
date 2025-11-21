const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  createTicketHandler,
  getTicketsHandler,
  updateTicketHandler,
  deleteTicketHandler
} = require('../controllers/ticketController');

router.use(auth);

router.get('/', getTicketsHandler);
router.post('/', createTicketHandler);
router.put('/:id', updateTicketHandler);
router.delete('/:id', deleteTicketHandler);

module.exports = router;
