const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Initialize SQLite Database
const dbPath = process.env.DB_PATH
  ? path.resolve(process.env.DB_PATH)
  : path.resolve(__dirname, 'ecozy.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Lỗi kết nối SQLite:', err.message);
  } else {
    console.log('Đã kết nối SQLite Database: ecozy.db');
  }
});

// Create tables and seed data based on Figma design (EcoZy screens: 001-018)
db.serialize(() => {
  // Users table
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT UNIQUE NOT NULL,
      address TEXT NOT NULL,
      eco_coins INTEGER DEFAULT 0,
      recycled_kg REAL DEFAULT 0,
      pickup_count INTEGER DEFAULT 0
    )
  `);

  // Materials / Waste categories
  db.run(`
    CREATE TABLE IF NOT EXISTS materials (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      points_per_kg INTEGER NOT NULL,
      unit_price_vnd INTEGER NOT NULL,
      tips TEXT NOT NULL,
      icon TEXT NOT NULL
    )
  `);

  // Pickups / Orders table
  db.run(`
    CREATE TABLE IF NOT EXISTS pickups (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      collector_name TEXT,
      status TEXT,
      scheduled_time TEXT,
      estimated_coins INTEGER,
      weight_kg REAL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(user_id) REFERENCES users(id)
    )
  `);

  // Vouchers table
  db.run(`
    CREATE TABLE IF NOT EXISTS vouchers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      brand TEXT NOT NULL,
      title TEXT NOT NULL,
      coins_cost INTEGER NOT NULL,
      days_left INTEGER NOT NULL,
      image_tag TEXT NOT NULL
    )
  `);

  // Seed default data if empty
  db.get('SELECT count(*) as count FROM users', (err, row) => {
    if (row && row.count === 0) {
      db.run(`
        INSERT INTO users (name, phone, address, eco_coins, recycled_kg, pickup_count)
        VALUES ('Lê Thị Nhật Vy', '0912678901', '24 Nguyễn Thị Minh Khai, Hải Châu', 2450, 32.5, 8)
      `);
    }
  });

  db.get('SELECT count(*) as count FROM materials', (err, row) => {
    if (row && row.count === 0) {
      const stmt = db.prepare(`INSERT INTO materials (name, category, points_per_kg, unit_price_vnd, tips, icon) VALUES (?, ?, ?, ?, ?, ?)`);
      stmt.run('Chai nhựa PET (Trong suốt)', 'Nhựa', 120, 6000, 'Làm sạch và ép dẹt chai nhựa trước khi gửi tái chế để tiết kiệm không gian.', 'bottle-tonic-outline');
      stmt.run('Vỏ lon nhôm', 'Kim loại', 250, 18000, 'Ép phẳng vỏ lon bia/nước ngọt, để ráo nước.', 'cube-outline');
      stmt.run('Giấy carton & bìa', 'Giấy', 80, 3500, 'Gấp gọn, buộc dây cố định, giữ khô ráo.', 'newspaper');
      stmt.run('Chai thủy tinh', 'Thủy tinh', 50, 2000, 'Rửa sạch cặn bẩn, phân loại theo màu trong/màu sẫm.', 'glass-wine');
      stmt.finalize();
    }
  });

  db.get('SELECT count(*) as count FROM vouchers', (err, row) => {
    if (row && row.count === 0) {
      const stmt = db.prepare(`INSERT INTO vouchers (brand, title, coins_cost, days_left, image_tag) VALUES (?, ?, ?, ?, ?)`);
      stmt.run('Lá Coffee', 'Giảm 30.000đ cho đơn từ 60.000đ', 1200, 12, 'coffee');
      stmt.run('EcoLife Mart', 'Voucher 50.000đ mua hàng xanh', 2000, 5, 'cart');
      stmt.run('Grab Xanh', 'Giảm 25.000đ chuyến xe điện', 800, 20, 'car');
      stmt.finalize();
    }
  });

  db.get('SELECT count(*) as count FROM pickups', (err, row) => {
    if (row && row.count === 0) {
      const stmt = db.prepare(`INSERT INTO pickups (user_id, collector_name, status, scheduled_time, estimated_coins, weight_kg) VALUES (?, ?, ?, ?, ?, ?)`);
      stmt.run(1, 'Bác Ve Ve - Chú Thành', 'Đang đến (còn 10 phút)', 'Hôm nay • 09:30', 850, 6.2);
      stmt.run(1, 'Ve Ve Đội Hải Châu', 'Hoàn thành', '28/10/2026 • 15:00', 620, 4.8);
      stmt.finalize();
    }
  });
});

// ================= API ROUTES =================

// User profile & stats (Screen 008)
app.get('/api/user/profile', (req, res) => {
  db.get('SELECT * FROM users LIMIT 1', (err, user) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(user);
  });
});

// Materials list (Screen 009, 016, 017)
app.get('/api/materials', (req, res) => {
  db.all('SELECT * FROM materials', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Vouchers (Screen 008, 010)
app.get('/api/vouchers', (req, res) => {
  db.all('SELECT * FROM vouchers', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Pickups / Orders (Screen 011, 018)
app.get('/api/pickups', (req, res) => {
  db.all('SELECT * FROM pickups ORDER BY id DESC', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Create new pickup order (Screen 019, 020)
app.post('/api/pickups', (req, res) => {
  const { weight_kg, scheduled_time, address } = req.body;
  const estimated_coins = Math.round((parseFloat(weight_kg) || 2.5) * 110);
  const collector = 'Ve Ve Hải Châu - Chú Thành (0905-123-456)';

  db.run(
    `INSERT INTO pickups (user_id, collector_name, status, scheduled_time, estimated_coins, weight_kg)
     VALUES (1, ?, 'Đã xác nhận', ?, ?, ?)`,
    [collector, scheduled_time || 'Hôm nay • 14:00', estimated_coins, parseFloat(weight_kg) || 2.5],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      // update user coins & kg
      db.run(
        `UPDATE users SET eco_coins = eco_coins + ?, recycled_kg = recycled_kg + ?, pickup_count = pickup_count + 1 WHERE id = 1`,
        [estimated_coins, parseFloat(weight_kg) || 2.5]
      );
      res.json({
        id: this.lastID,
        message: 'Đặt lịch thu gom thành công!',
        estimated_coins,
        collector_name: collector
      });
    }
  );
});

// Mock AI Scan detection (Screen 012 -> 013 -> 014)
app.post('/api/ai/scan', (req, res) => {
  setTimeout(() => {
    res.json({
      recognized: true,
      material: 'Chai nhựa PET (Trong suốt)',
      category: 'Nhựa tái chế',
      confidence: '98.6%',
      estimated_weight_range: '0.2 - 0.5 kg',
      points_per_item: 120,
      co2_saved: '0.35 kg CO₂',
      instruction: 'Làm sạch, tháo nắp chai và ép dẹt để tiết kiệm thể tích lưu trữ.'
    });
  }, 1000);
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'ecozy-backend', timestamp: new Date() });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`EcoZy Mock & SQLite API Server is running on port ${PORT}`);
});

