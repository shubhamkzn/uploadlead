// utils/checkDuplicate.js
import { getDB } from '../lib/db.js';

export const isDuplicateLead = async ({ email, date_of_birth, first_name, last_name }) => {
  const db = getDB(); // ✅ call the function
  const [rows] = await db.execute(
    `SELECT id FROM c2a_nec_lt_five9
     WHERE email = ? AND date_of_birth = ? AND first_name = ? AND last_name = ?
     LIMIT 1`,
    [email, date_of_birth, first_name, last_name]
  );
  return rows.length > 0;
};
