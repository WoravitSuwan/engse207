// server.js
// ENGSE207 - Week 3 Monolithic Task Board

const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 3000;

// ---------- MIDDLEWARE ----------
app.use(express.json());
app.use(express.static('public'));

// ---------- DATABASE ----------
const db = new sqlite3.Database(
  path.join(__dirname, 'database', 'tasks.db'),
  (err) => {
    if (err) {
      console.error('❌ Database connection error:', err.message);
    } else {
      console.log('✅ Database connected');
    }
  }
);

// ---------- API ROUTES ----------

// GET all tasks -> { tasks: [...] }
app.get('/api/tasks', (req, res) => {
  const sql = 'SELECT * FROM tasks ORDER BY created_at DESC';
  db.all(sql, [], (err, rows) => {
    if (err) {
      console.error('Error fetching tasks:', err.message);
      return res.status(500).json({ error: 'Failed to fetch tasks' });
    }
    res.json({ tasks: rows });
  });
});

// GET single task -> { task: {...} }
app.get('/api/tasks/:id', (req, res) => {
  const { id } = req.params;
  const sql = 'SELECT * FROM tasks WHERE id = ?';

  db.get(sql, [id], (err, row) => {
    if (err) {
      console.error('Error fetching task:', err.message);
      return res.status(500).json({ error: 'Failed to fetch task' });
    }
    if (!row) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.json({ task: row });
  });
});

// CREATE task -> 201 + { task: {...} }
app.post('/api/tasks', (req, res) => {
  const { title, description, priority } = req.body;

  if (!title || title.trim() === '') {
    return res.status(400).json({ error: 'Title is required' });
  }

  // ✅ แปลง priority ให้เป็นตัวใหญ่หมด และ validate ให้ตรงกับ CHECK
  const allowedPriorities = ['LOW', 'MEDIUM', 'HIGH'];
  let normalizedPriority = (priority || 'MEDIUM').toString().toUpperCase();
  if (!allowedPriorities.includes(normalizedPriority)) {
    normalizedPriority = 'MEDIUM';
  }

  const sql = `
    INSERT INTO tasks (title, description, status, priority)
    VALUES (?, ?, 'TODO', ?)
  `;

  const values = [
    title.trim(),
    description || null,
    normalizedPriority
  ];

  db.run(sql, values, function (err) {
    if (err) {
      console.error('Error creating task:', err.message);
      return res.status(500).json({ error: 'Failed to create task' });
    }

    db.get('SELECT * FROM tasks WHERE id = ?', [this.lastID], (err2, row) => {
      if (err2) {
        console.error('Error fetching new task:', err2.message);
        return res.status(500).json({ error: 'Failed to fetch new task' });
      }
      // ตรงกับที่ app.js ใช้: data.task
      res.status(201).json({ task: row });
    });
  });
});

// PUT update task (optional, สำหรับ lab)
app.put('/api/tasks/:id', (req, res) => {
  const { id } = req.params;
  const { title, description, status, priority } = req.body;

  const updates = [];
  const values = [];

  if (title !== undefined) {
    updates.push('title = ?');
    values.push(title);
  }
  if (description !== undefined) {
    updates.push('description = ?');
    values.push(description);
  }
  if (status !== undefined) {
    updates.push('status = ?');
    values.push(status);
  }
  if (priority !== undefined) {
    // normalize priority ด้วย
    const allowed = ['LOW', 'MEDIUM', 'HIGH'];
    let p = priority.toString().toUpperCase();
    if (!allowed.includes(p)) p = 'MEDIUM';
    updates.push('priority = ?');
    values.push(p);
  }

  if (updates.length === 0) {
    return res.status(400).json({ error: 'No fields provided to update' });
  }

  const sql = `UPDATE tasks SET ${updates.join(', ')},
               updated_at = CURRENT_TIMESTAMP WHERE id = ?`;
  values.push(id);

  db.run(sql, values, function (err) {
    if (err) {
      console.error('Error updating task:', err.message);
      return res.status(500).json({ error: 'Failed to update task' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }

    db.get('SELECT * FROM tasks WHERE id = ?', [id], (err2, row) => {
      if (err2) {
        console.error('Error fetching updated task:', err2.message);
        return res.status(500).json({ error: 'Failed to fetch updated task' });
      }
      res.json({ task: row });
    });
  });
});

// PATCH status -> ใช้กับ updateTaskStatus()
app.patch('/api/tasks/:id/status', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const validStatuses = ['TODO', 'IN_PROGRESS', 'DONE'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({
      error: 'Invalid status. Must be TODO, IN_PROGRESS, or DONE'
    });
  }

  const sql = `
    UPDATE tasks
    SET status = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `;

  db.run(sql, [status, id], function (err) {
    if (err) {
      console.error('Error updating status:', err.message);
      return res.status(500).json({ error: 'Failed to update status' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.json({ message: 'Status updated successfully' });
  });
});

// DELETE task -> ใช้กับ deleteTask()
app.delete('/api/tasks/:id', (req, res) => {
  const { id } = req.params;
  const sql = 'DELETE FROM tasks WHERE id = ?';

  db.run(sql, [id], function (err) {
    if (err) {
      console.error('Error deleting task:', err.message);
      return res.status(500).json({ error: 'Failed to delete task' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.json({ message: 'Task deleted successfully' });
  });
});

// ---------- FRONTEND ----------
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ---------- START SERVER ----------
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
