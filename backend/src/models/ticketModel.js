const pool = require('../config/db');

async function createTicket({ title, description, priority, status, createdBy }) {
  const result = await pool.query(
    `INSERT INTO tickets (title, description, priority, status, created_by)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [title, description, priority, status || 'open', createdBy]
  );
  return result.rows[0];
}

async function getTickets() {
  const result = await pool.query(
    `SELECT t.*, u.email AS created_by_email
     FROM tickets t
     LEFT JOIN users u ON t.created_by = u.id
     ORDER BY t.created_at DESC`
  );
  return result.rows;
}

async function updateTicket(id, fields) {
  const { title, description, priority, status } = fields;
  const result = await pool.query(
    `UPDATE tickets
     SET title = $1,
         description = $2,
         priority = $3,
         status = $4,
         updated_at = NOW()
     WHERE id = $5
     RETURNING *`,
    [title, description, priority, status, id]
  );
  return result.rows[0];
}

async function deleteTicket(id) {
  await pool.query(`DELETE FROM tickets WHERE id = $1`, [id]);
}

module.exports = { createTicket, getTickets, updateTicket, deleteTicket };
