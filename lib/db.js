import Database from 'better-sqlite3';
import path from 'path';

// SQLite file stored in project root
const db = new Database(path.resolve('./zakat.sqlite'));

// Ensure table exists
db.prepare(`
  CREATE TABLE IF NOT EXISTS zakat_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    gold REAL, silver REAL, cash REAL, bank REAL,
    business REAL, investments REAL, property REAL, other REAL,
    liabilities REAL, total_assets REAL, net_assets REAL, zakaat REAL,
    submitted_by TEXT, created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`).run();

export function insertZakat(vals) {
  const stmt = db.prepare(`
    INSERT INTO zakat_logs
    (gold, silver, cash, bank, business, investments, property, other, liabilities, total_assets, net_assets, zakaat, submitted_by)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  stmt.run(
    vals.gold, vals.silver, vals.cash, vals.bank,
    vals.business, vals.investments, vals.property, vals.other,
    vals.liabilities, vals.total_assets, vals.net_assets,
    vals.zakaat, vals.submitted_by
  );
}

export function fetchLogs({ minNetAssets, fromDate, toDate, submittedBy }) {
  let query = `SELECT * FROM zakat_logs WHERE 1=1`;
  const params = [];

  if (minNetAssets) {
    query += ` AND net_assets >= ?`;
    params.push(minNetAssets);
  }
  if (fromDate) {
    query += ` AND created_at >= ?`;
    params.push(fromDate);
  }
  if (toDate) {
    query += ` AND created_at <= ?`;
    params.push(toDate);
  }
  if (submittedBy) {
    query += ` AND submitted_by = ?`;
    params.push(submittedBy);
  }

  return db.prepare(query).all(...params);
}
