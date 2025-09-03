import axios from 'axios';
import { getDB } from '../lib/db.js';

export const handleSubmit = async (req, res) => {
  try {
    const input = req.body;
    const table_name = 'robinlugo2_lead_powerport';

    // Construct final payload
    const formData = {
      ip_adress: input.ip_adress,
      first_name: input.first_name,
      last_name: input.last_name,
      number1: input.number1,
      email: input.email,
      other_cancer_type: input.other_cancer_type,
      verification_id: input.verification_id,
      inquiry_date: input.inquiry_date,
      alt_phone: input.alt_phone,
      plaid_ID: input.plaid_ID,
      data_source: input.data_source,
      Diagnosis_Date: input.Diagnosis_Date,
      State_Diagnosed: input.State_Diagnosed,
      Proof_Of_Cancer: input.Proof_Of_Cancer,
      Where_Diagnosed: input.Where_Diagnosed,
      Diagnosed_Address: input.Diagnosed_Address,
      Diagnosed_Phone: input.Diagnosed_Phone,
      Diagnosing_Doctor: input.Diagnosing_Doctor,
      Where_Treated: input.Where_Treated,
      Treated_Address: input.Treated_Address,
      Treated_Phone: input.Treated_Phone,
      Treated_Doctor: input.Treated_Doctor,
      date_of_birth: input.date_of_birth,
      lp_campaign_id: 26416,
      lp_supplier_id: 75768,
      lp_key: 'jwyhk2jqh0wjp'
    };

    // Log missing fields (helps debugging)
    // Object.entries(formData).forEach(([key, value]) => {
    //   if (value === undefined) console.warn(`⚠️ Missing field: ${key}`);
    // });

    // Send to external API
    // const response = await axios.post('https://api.leadprosper.io/direct_post', formData, {
    //   headers: { 'Content-Type': 'application/json' }
    // });

    // Mock external API response (for now)
    const response = {
      data: {
        id: "19a63c72-8709-4256-b099-09eb07c6f810", // leadprosper_request_id
        lead_id: "b59OMX4B8J-QmL7XJ211",
        status: "ACCEPTED",
        code: 0,
        message: ""
      }
    };

    const result = response.data;

    if (result.status === 'ACCEPTED') {
      const db = getDB();

      const sql = `
        INSERT INTO ${table_name} (
          ip_adress, first_name, last_name, number1, email, other_cancer_type, verification_id,
          inquiry_date, alt_phone, plaid_ID, data_source, Diagnosis_Date, State_Diagnosed, Proof_Of_Cancer,
          Where_Diagnosed, Diagnosed_Address, Diagnosed_Phone, Diagnosing_Doctor, Where_Treated, 
          Treated_Address, Treated_Phone, Treated_Doctor, date_of_birth,
          lp_campaign_id, lp_supplier_id, lp_key, lead_id,leadprosper_request_id
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,?,?)
      `;

      const values = [
        formData.ip_adress,
        formData.first_name,
        formData.last_name,
        formData.number1,
        formData.email,
        formData.other_cancer_type,
        formData.verification_id,
        formData.inquiry_date,
        formData.alt_phone,
        formData.plaid_ID,
        formData.data_source,
        formData.Diagnosis_Date,
        formData.State_Diagnosed,
        formData.Proof_Of_Cancer,
        formData.Where_Diagnosed,
        formData.Diagnosed_Address,
        formData.Diagnosed_Phone,
        formData.Diagnosing_Doctor,
        formData.Where_Treated,
        formData.Treated_Address,
        formData.Treated_Phone,
        formData.Treated_Doctor,
        formData.date_of_birth,
        formData.lp_campaign_id,
        formData.lp_supplier_id,
        formData.lp_key,
        result.lead_id,
        result.id
      ];

      await db.execute(sql, values);

      res.json({ status: 'ACCEPTED', lead_id: result.lead_id });
    } else {
      res.json({ status: result.status, message: result.message });
    }
  } catch (error) {
    console.error('[Form Error]', error.response?.data || error.message);
    res.status(500).json({ status: 'ERROR', message: 'Internal Server Error' });
  }
};
