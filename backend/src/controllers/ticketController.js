const {
  createTicket,
  getTickets,
  updateTicket,
  deleteTicket
} = require('../models/ticketModel');

async function createTicketHandler(req, res) {
  try {
    const { title, description, priority, status } = req.body;
    const ticket = await createTicket({
      title,
      description,
      priority,
      status,
      createdBy: req.user.id
    });
    res.status(201).json(ticket);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not create ticket' });
  }
}

async function getTicketsHandler(req, res) {
  try {
    const tickets = await getTickets();
    res.json(tickets);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not fetch tickets' });
  }
}

async function updateTicketHandler(req, res) {
  try {
    const { id } = req.params;
    const ticket = await updateTicket(id, req.body);
    res.json(ticket);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not update ticket' });
  }
}

async function deleteTicketHandler(req, res) {
  try {
    const { id } = req.params;
    await deleteTicket(id);
    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not delete ticket' });
  }
}

module.exports = {
  createTicketHandler,
  getTicketsHandler,
  updateTicketHandler,
  deleteTicketHandler
};
