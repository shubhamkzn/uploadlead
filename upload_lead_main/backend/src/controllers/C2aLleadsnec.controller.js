import axios from 'axios';
import { getDB } from '../lib/db.js';

export const handleSubmit = async (req, res) => {
  try {
    const input = req.body;
    const table = 'robinlugo2_lead_llnec';

    // Generate unique intake_id using email + random + timestamp
    const emailPrefix = input.email ? input.email.replace(/[^a-zA-Z0-9]/g, '_') : 'anonymous';
    const randomId = Math.random().toString(36).substring(2, 15);
    const timestamp = Date.now();
    const intake_id = `${emailPrefix}_${randomId}_${timestamp}`;

    const formData = {
      lp_campaign_id: 23212,
      lp_supplier_id: 63209,
      lp_key: 'vwnhgn35c6jzz',
      ip_adress: req.ip || '',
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
      given_cow_milk: input.given_cow_milk || '',
      child_born_prematurely: input.child_born_prematurely || '',
      currently_working_with_lawyer: input.currently_working_with_lawyer || '',
      inquiry_date: input.inquiry_date || '',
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
      intake_id: intake_id // Add intake_id to formData for foreign key reference
    };

    // Send to LeadProsper
    // const response = await axios.post(
    //   'https://api.leadprosper.io/direct_post',
    //   formData,
    //   { headers: { 'Content-Type': 'application/json' } }
    // );
    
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
        INSERT INTO ${table} (
          lp_campaign_id, lp_supplier_id, lp_key, ip_adress, first_name, last_name, email, number1, date_of_birth,
          street, city, state, zip, other_cancer_type, verification_id, given_cow_milk, child_born_prematurely,
          currently_working_with_lawyer, inquiry_date, plaid_ID, data_source, Diagnosis_Date, State_Diagnosed,
          Proof_Of_Cancer, Where_Diagnosed, Diagnosed_Address, Diagnosed_Phone, Diagnosing_Doctor, Where_Treated,
          Treated_Address, Treated_Phone, Treated_Doctor, lead_id, leadprosper_request_id, intake_id
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;

      const values = [
        formData.lp_campaign_id,
        formData.lp_supplier_id,
        formData.lp_key,
        formData.ip_adress,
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
        formData.given_cow_milk,
        formData.child_born_prematurely,
        formData.currently_working_with_lawyer,
        formData.inquiry_date,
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
        result.lead_id,
        result.id,
        intake_id
      ];

      await db.execute(sql, values);

      return res.json({ 
        status: 'ACCEPTED', 
        lead_id: result.lead_id,
        intake_id: intake_id // Return intake_id for file uploads
      });
    } else {
      return res.status(400).json({ status: result.status, message: result.message });
    }
  } catch (err) {
    console.error('[Form Submit Error]', err.response?.data || err.message);
    return res.status(500).json({ status: 'ERROR', message: 'Internal Server Error' });
  }
};