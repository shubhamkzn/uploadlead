// POST controller for Paraquat form (Node.js + Express + MySQL)
import axios from 'axios';
import { getDB } from '../lib/db.js';

export const handleSubmit = async (req, res) => {
  try {
    const input = req.body;
    const table_name = 'robinlugo2_lead_paraquat';

    // Construct payload to send to LeadProsper
    const formData = {
      ip_adress: input.ip_adress || '',
      first_name: input.first_name || '',
      last_name: input.last_name || '',
      email: input.email || '',
      number1: input.number1 || '',
      date_of_birth: input.date_of_birth || '',
      street: input.street || '',
      city: input.city || '',
      state: input.state || '',
      zip: input.zip || '',
      other_cancer_type: input.other_cancer_type || '',
      verification_id: input.verification_id || '',
      currently_working_with_attorney: input.currently_working_with_attorney || '',
      used_paraquat: input.used_paraquat || '',
      diagnosed_with_parkinsons: input.diagnosed_with_parkinsons || '',
      medication: input.medication || '',
      inquiry_date: input.inquiry_date || '',
      exposure_and_symptoms: input.exposure_and_symptoms || '',
      SOL_expired: input.SOL_expired || '',
      plaid_ID: input.plaid_ID || '',
      data_source: input.data_source || '',
      Diagnosis_Date: input.Diagnosis_Date || '',
      State_Diagnosed: input.State_Diagnosed || '',
      Proof_Of_Cancer: input.Proof_Of_Cancer || '',
      Where_Diagnosed: input.Where_Diagnosed || '',
      Diagnosed_Address: input.Diagnosed_Address || '',
      Diagnosed_Phone: input.Diagnosed_Phone || '',
      Diagnosing_Doctor: input.Diagnosing_Doctor || '',
      Where_Treated: input.Where_Treated || '',
      Treated_Address: input.Treated_Address || '',
      Treated_Phone: input.Treated_Phone || '',
      Treated_Doctor: input.Treated_Doctor || '',
      lp_campaign_id: 23214,
      lp_supplier_id: 63211,
      lp_key: 'lwohe2wqs1xey',

    };

    // Log missing fields
    // Object.entries(formData).forEach(([k, v]) => {
    //   if (v === undefined) console.warn(`⚠️ Missing: ${k}`);
    // });

    // Send to LeadProsper
    // const leadResponse = await axios.post('https://api.leadprosper.io/direct_post', formData, {
    //   headers: { 'Content-Type': 'application/json' },
    // });
    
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
          first_name, last_name, email, number1, date_of_birth, street, city, state, zip,
          other_cancer_type, verification_id, currently_working_with_attorney, used_paraquat,
          diagnosed_with_parkinsons, medication, inquiry_date, exposure_and_symptoms, SOL_expired,
          plaid_ID, data_source, Diagnosis_Date, State_Diagnosed, Proof_Of_Cancer,
          Where_Diagnosed, Diagnosed_Address, Diagnosed_Phone, Diagnosing_Doctor,
          Where_Treated, Treated_Address, Treated_Phone, Treated_Doctor,
          lp_campaign_id, lp_supplier_id, lp_key, ip_adress, lead_id, leadprosper_request_id
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;

      const values = [
        formData.first_name,
        formData.last_name,
        formData.email,
        formData.number1,
        formData.date_of_birth,
        formData.street,
        formData.city,
        formData.state,
        formData.zip,
        formData.other_cancer_type,
        formData.verification_id,
        formData.currently_working_with_attorney,
        formData.used_paraquat,
        formData.diagnosed_with_parkinsons,
        formData.medication,
        formData.inquiry_date,
        formData.exposure_and_symptoms,
        formData.SOL_expired,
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
        formData.lp_campaign_id,
        formData.lp_supplier_id,
        formData.lp_key,
        formData.ip_adress,
        result.lead_id,
        result.id
      ];

      await db.execute(sql, values);
      return res.json({ status: 'ACCEPTED', lead_id: result.lead_id });
    } else {
      return res.status(400).json({ status: result.status, message: result.message });
    }
  } catch (err) {
    console.error('[Form Submit Error]', err.response?.data || err.message);
    return res.status(500).json({ status: 'ERROR', message: 'Internal Server Error' });
  }
};
