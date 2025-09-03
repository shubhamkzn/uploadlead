// controllers/submitTalcum.js
import axios from 'axios';
import { getDB } from '../lib/db.js';

export const handleSubmit = async (req, res) => {
  try {
    const input = req.body;
    const table_name = 'aea_aff_peronal_injury';

    const formData = {
      firstname: input.firstname || '',
      lastname: input.lastname || '',
      email: input.email || '',
      county: input.county || '',
      phone1: input.phone1 || '',
      ssid: input.ssid || '',
      trustedform: input.trustedform || '',
      diagnosis: input.diagnosis || '',
      dob: input.dob || '',
      attorney: input.attorney || 'no'
    };

    // Send to external API (LeadByte)
    // const response = await axios.post(
    //   'http://drivedigitalads.leadbyte.com/api/submit.php?campid=PERSONAL-INJURY-LEAD&sid=AEA&returnjson=yes',
    //   new URLS earchParams(formData) // send as x-www-form-urlencoded
    // );

    const result = response.data;

    if (result.leadId) {
      const db = getDB();

      const sql = `
        INSERT INTO ${table_name} (
          leadId, firstname, lastname, email, county,
          phone1, ssid, trustedform, diagnosis, dob, attorney
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;

      const values = [
        result.leadId,
        formData.firstname,
        formData.lastname,
        formData.email,
        formData.county,
        formData.phone1,
        formData.ssid,
        formData.trustedform,
        formData.diagnosis,
        formData.dob,
        formData.attorney
      ];

      await db.execute(sql, values);

      res.json({ status: 'ACCEPTED', leadId: result.leadId });
    } else {
      res.status(400).json({ status: 'REJECTED', message: 'Lead ID not returned' });
    }
  } catch (error) {
    console.error('[Form Submit Error]', error.response?.data || error.message);
    res.status(500).json({ status: 'ERROR', message: 'Internal Server Error' });
  }
};
