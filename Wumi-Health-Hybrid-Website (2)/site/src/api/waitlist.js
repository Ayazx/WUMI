import fs from 'fs';
import path from 'path';

// Simple CSV-based waitlist storage
// In production, you'd want to use a proper database like Postgres or Airtable

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { email, role } = req.body;

    if (!email || !role) {
      return res.status(400).json({ message: 'Email and role are required' });
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Invalid email format' });
    }

    const timestamp = new Date().toISOString();
    const csvRow = `"${email}","${role}","${timestamp}"\n`;
    
    const csvPath = path.join(process.cwd(), 'data', 'waitlist.csv');
    
    // Ensure data directory exists
    const dataDir = path.dirname(csvPath);
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    // Create CSV header if file doesn't exist
    if (!fs.existsSync(csvPath)) {
      fs.writeFileSync(csvPath, 'email,role,timestamp\n');
    }

    // Append new entry
    fs.appendFileSync(csvPath, csvRow);

    return res.status(200).json({ 
      message: 'Successfully added to waitlist',
      data: { email, role, timestamp }
    });

  } catch (error) {
    console.error('Waitlist API Error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
}

/* 
 * TO SWITCH TO POSTGRES:
 * 
 * Replace the CSV logic above with:
 * 
 * import { Pool } from 'pg';
 * 
 * const pool = new Pool({
 *   connectionString: process.env.DATABASE_URL,
 * });
 * 
 * // In the handler function:
 * const query = 'INSERT INTO waitlist (email, role, created_at) VALUES ($1, $2, $3)';
 * await pool.query(query, [email, role, new Date()]);
 * 
 */

/* 
 * TO SWITCH TO AIRTABLE:
 * 
 * import Airtable from 'airtable';
 * 
 * const base = new Airtable({ apiKey: process.env.AIRTABLE_API_KEY })
 *   .base(process.env.AIRTABLE_BASE_ID);
 * 
 * // In the handler function:
 * await base('Waitlist').create([
 *   {
 *     fields: {
 *       Email: email,
 *       Role: role,
 *       'Created At': new Date().toISOString(),
 *     },
 *   },
 * ]);
 * 
 */