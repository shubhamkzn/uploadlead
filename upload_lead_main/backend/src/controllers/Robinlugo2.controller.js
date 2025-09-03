// controllers/Robinlugo2.controller.js
import axios from 'axios';
import fs from 'fs';
import path from 'path';
import FormData from 'form-data';
import { getDB } from '../lib/db.js'; // Adjust the import path as necessary

function generateTicket() {
  let code = (Math.floor(Math.random() * 90000000) + 10000000).toString(); // 8 digits
  const chr = String.fromCharCode(65 + Math.floor(Math.random() * 26));
  const idx = Math.floor(Math.random() * 8);
  return code.substring(0, idx) + chr + code.substring(idx);
}

// Helper function to sanitize  components filename
function sanitizeForFilename(str) {
  if (!str) return 'unknown';
  return str.replace(/[^a-zA-Z0-9._-]/g, '_').replace(/_{2,}/g, '_');
}

// Helper function to rename and move files
async function renameAndMoveFile(file, email, externalId, uploadDir) {
  const originalPath = file.path;
  const fileExtension = path.extname(file.originalname);
  const sanitizedEmail = sanitizeForFilename(email);
  const timestamp = Date.now();
  const randomId = Math.random().toString(36).substring(2, 8);
  
  // New filename format: email_externalId_timestamp_randomId_fieldname.ext
  const newFileName = `${sanitizedEmail}_${externalId}_${timestamp}_${randomId}_${file.fieldname}${fileExtension}`;
  const newPath = path.join(uploadDir, newFileName);
  
  try {
    // Move/rename the file
    await fs.promises.rename(originalPath, newPath);
    
    return {
      newFileName,
      newPath,
      success: true
    };
  } catch (error) {
    console.error('Error renaming file:', error);
    return {
      newFileName: file.filename,
      newPath: originalPath,
      success: false,
      error: error.message
    };
  }
}

export async function handleSubmit(req, res) {
  const unqid = generateTicket();
  console.log('🆔 Generated Ticket:', unqid);

  const f = req.body;
  const uploadDir = path.join(process.cwd(), 'uploads');

  // ✅ Flatten file inputs from multer
  const files = [
    ...(req.files?.retainer_pdf || []),
    ...(req.files?.files || [])
  ];

  const intake = {
    meta: { id: unqid },
    parties: [
      {
        type: 'Claimant',
        firstName: f.firstName,
        lastName: f.lastName,
        phone: f.phone,
        dob: f.dob,
        email: f.email,
        ssn: f.ssn,
        address: {
          street: f.street,
          city: f.city,
          state: f.state,
          zip: f.zip
        }
      },
      {
        type: 'OnBehalfOf',
        firstName: f.firstNameCaller || '',
        lastName: f.lastNameCaller || '',
        relationship: f.relationshipCaller || 'Father',
        dod: f.dod || ''
      },
      {
        type: 'Emergency',
        fullName: f.fullNameEmergency || '',
        phone: f.phoneEmergency || '',
        relationship: f.relationshipEmergency || 'Father',
        address: { fullAddress: f.fullAddressEmergency || '' }
      }
    ],
    custom: {
      atCampLejeuneAug1954toDec: !!f.atCampLejeuneAug1954toDec,
      atCamp30DaysPlus: !!f.atCamp30DaysPlus,
      reasonStationed: f.reasonStationed || '',
      otherReasons: f.otherReasons || '',
      startDt: f.startDt || '',
      stopDt: f.stopDt || '',
      otherDates: f.otherDates || '',
      onActiveDuty: !!f.onActiveDuty,
      exposureLocation: f.exposureLocation || '',
      otherExposureLocations: f.otherExposureLocations || '',
      bladderCancer: !!f.bladderCancer,
      bladderCancerDt: f.bladderCancerDt || '',
      kidneyCancer: !!f.kidneyCancer,
      kidneyCancerDt: f.kidneyCancerDt || '',
      leukemia: !!f.leukemia,
      leukemiaDt: f.leukemiaDt || '',
      liverCancerDt: f.liverCancerDt || '',
      multipleMyelomaDt: f.multipleMyelomaDt || '',
      nonHodgkinLymphomaDt: f.nonHodgkinLymphomaDt || '',
      otherInjury: f.otherInjury || '',
      otherInjuryDt: f.otherInjuryDt || '',
      disabilityBenefits: !!f.disabilityBenefits,
      diagnosingDoctor: f.diagnosingDoctor || '',
      diagnosingFacilityName: f.diagnosingFacilityName || '',
      diagnosingFacilityAddress: f.diagnosingFacilityAddress || '',
      diagnosingFacilityPhone: f.diagnosingFacilityPhone || '',
      treatingDoctor: f.treatingDoctor || '',
      treatingFacilityName: f.treatingFacilityName || '',
      treatingFacilityAddress: f.treatingFacilityAddress || '',
      treatingFacilityPhone: f.treatingFacilityPhone || '',
      primaryCareDoctor: f.primaryCareDoctor || '',
      primaryCareAddress: f.primaryCareAddress || '',
      primaryCarePhone: f.primaryCarePhone || '',
      otherFacilityName: f.otherFacilityName || '',
      otherDoctor: f.otherDoctor || '',
      otherFacilityAddress: f.otherFacilityAddress || '',
      otherFacilityPhone: f.otherFacilityPhone || '',
      stateOfDeath: f.stateOfDeath || '',
      causeOfDeathKnown: !!f.causeOfDeathKnown,
      causeOfDeath: f.causeOfDeath || '',
      onBehalfAuthority: f.onBehalfAuthority || ''
    }
  };

  try {
    // Mocked API response
    const intakeRes = {
      status: 200,
      data: {
        ids: ['mock-external-id-987654321'],
        case_lead_id: 'MOCKCASEID987654321'
      }
    };

    const externalId = intakeRes.data?.ids?.[0];
    const db = getDB();

    // ✅ Intake DB insert
    const sql = `INSERT INTO robinlugo2_intakes (
      unqid, external_id, first_name, last_name, phone, dob, email, ssn, street,
      city, state, zip, first_name_caller, last_name_caller, relationship_caller, dod,
      full_name_emergency, phone_emergency, relationship_emergency, full_address_emergency,
      at_camp_lejeune_aug1954_to_dec, at_camp_30_days_plus, on_active_duty, bladder_cancer,
      kidney_cancer, leukemia, disability_benefits, cause_of_death_known, reason_stationed,
      other_reasons, start_dt, stop_dt, other_dates, exposure_location, other_exposure_locations,
      bladder_cancer_dt, kidney_cancer_dt, leukemia_dt, liver_cancer_dt, multiple_myeloma_dt,
      non_hodgkin_lymphoma_dt, other_injury, other_injury_dt, diagnosing_doctor, diagnosing_facility_name,
      diagnosing_facility_address, diagnosing_facility_phone, treating_doctor, treating_facility_name,
      treating_facility_address, treating_facility_phone, primary_care_doctor, primary_care_address,
      primary_care_phone, other_facility_name, other_doctor, other_facility_address, other_facility_phone,
      state_of_death, cause_of_death, on_behalf_authority
    ) VALUES (
       ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
    )`;

    const values = [
      unqid, externalId, f.firstName, f.lastName, f.phone, f.dob, f.email, f.ssn, f.street,
      f.city, f.state, f.zip, f.firstNameCaller, f.lastNameCaller, f.relationshipCaller, f.dod,
      f.fullNameEmergency, f.phoneEmergency, f.relationshipEmergency, f.fullAddressEmergency,
      f.atCampLejeuneAug1954toDec ? 1 : 0, f.atCamp30DaysPlus ? 1 : 0, f.onActiveDuty ? 1 : 0, f.bladderCancer ? 1 : 0,
      f.kidneyCancer ? 1 : 0, f.leukemia ? 1 : 0, f.disabilityBenefits ? 1 : 0, f.causeOfDeathKnown ? 1 : 0, f.reasonStationed,
      f.otherReasons, f.startDt, f.stopDt, f.otherDates, f.exposureLocation, f.otherExposureLocations,
      f.bladderCancerDt, f.kidneyCancerDt, f.leukemiaDt, f.liverCancerDt, f.multipleMyelomaDt,
      f.nonHodgkinLymphomaDt, f.otherInjury, f.otherInjuryDt, f.diagnosingDoctor, f.diagnosingFacilityName,
      f.diagnosingFacilityAddress, f.diagnosingFacilityPhone, f.treatingDoctor, f.treatingFacilityName,
      f.treatingFacilityAddress, f.treatingFacilityPhone, f.primaryCareDoctor, f.primaryCareAddress,
      f.primaryCarePhone, f.otherFacilityName, f.otherDoctor, f.otherFacilityAddress, f.otherFacilityPhone,
      f.stateOfDeath, f.causeOfDeath, f.onBehalfAuthority
    ];

    await db.execute(sql, values);

    // ✅ Process and rename files, then save to database
    const uploadSql = `
      INSERT INTO robinlugo2_uploads (
        external_id, file_name, original_name, mime_type, size, upload_type, email, file_path
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const processedFiles = [];
    const fileProcessingErrors = [];

    for (const file of files) {
      try {
        // Rename and move the file
        const renameResult = await renameAndMoveFile(file, f.email, externalId, uploadDir);
        
        if (!renameResult.success) {
          fileProcessingErrors.push({
            originalName: file.originalname,
            error: renameResult.error
          });
          console.warn(`⚠️ Failed to rename file ${file.originalname}:`, renameResult.error);
        }

        const uploadValues = [
          externalId,
          renameResult.newFileName,
          file.originalname,
          file.mimetype,
          file.size,
          file.fieldname,
          f.email || '',
          renameResult.newPath 
        ];

        await db.execute(uploadSql, uploadValues);
        
        processedFiles.push({
          originalName: file.originalname,
          newFileName: renameResult.newFileName,
          path: renameResult.newPath,
          renamed: renameResult.success
        });

        console.log(`✅ File processed: ${file.originalname} -> ${renameResult.newFileName}`);
        
      } catch (dbError) {
        console.error(`❌ Database error for file ${file.originalname}:`, dbError);
        fileProcessingErrors.push({
          originalName: file.originalname,
          error: dbError.message
        });
        
        // Clean up the renamed file if database insert failed
        try {
          if (fs.existsSync(renameResult?.newPath)) {
            await fs.promises.unlink(renameResult.newPath);
          }
        } catch (cleanupError) {
          console.error('Failed to cleanup file after DB error:', cleanupError);
        }
      }
    }

    // ✅ Mock external file upload (you can implement actual API call here)
    const uploadRes = { status: 200 };

    const response = {
      success: true,
      ticketId: unqid,
      externalId,
      intakeStatus: intakeRes.status,
      uploadStatus: uploadRes.status,
      filesUploaded: processedFiles.length,
      processedFiles,
      ...(fileProcessingErrors.length > 0 && { 
        fileProcessingErrors,
        warnings: `${fileProcessingErrors.length} file(s) had processing issues`
      })
    };

    return res.status(200).json(response);

  } catch (error) {
    console.error('❌ Submission Error:', error?.response?.data || error.message);
    
    // Clean up any uploaded files if there's a major error
    for (const file of files) {
      try {
        if (fs.existsSync(file.path)) {
          await fs.promises.unlink(file.path);
        }
      } catch (cleanupError) {
        console.error('Failed to cleanup file after error:', cleanupError);
      }
    }

    return res.status(500).json({
      success: false,
      message: 'Submission failed',
      error: error?.response?.data || error.message
    });
  }
}