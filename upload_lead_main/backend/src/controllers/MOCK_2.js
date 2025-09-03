// controllers/intakeStructuredController.js

import { v4 as uuidv4 } from 'uuid';
import { db } from '../models/db.js';
import {genTicketString } from '../util/generateId.js';
export const handleStructuredIntakeSubmission = async (req, res) => {
  try {
    const intake_id = genTicketString();
    const body = req.body;

    // Meta
    const meta = {
      id: intake_id,
      createDt: new Date(),
      timestamp: Date.now()
    };

    // Claimant Address
    const claimantAddress = {
      street: body.street,
      city: body.city,
      state: body.state,
      zip: body.zip
    };

    // Claimant Party
    const claimant = {
      type: 'Claimant',
      firstName: body.firstName,
      lastName: body.lastName,
      gender: body.gender || 'Male',
      ssn: body.ssn,
      dob: body.dob,
      email: body.email,
      phone: body.phone,
      address: claimantAddress
    };

    // Caller Party
    const caller = {
      type: 'OnBehalfOf',
      firstName: body.firstNameCaller || '',
      lastName: body.lastNameCaller || '',
      relationship: body.relationshipCaller || 'Father',
      dod: body.dod || ''
    };

    // Emergency Party
    const emergencyAddress = {
      fullAddress: body.fullAddressEmergency || ''
    };
    const emergency = {
      type: 'Emergency',
      fullName: body.fullNameEmergency || '',
      phone: body.phoneEmergency || '',
      relationship: body.relationshipEmergency || 'Father',
      address: emergencyAddress
    };

    // CustomCampLeJeuene
    const custom = {
      atCampLejeuneAug1954toDec: body.atCampLejeuneAug1954toDec === 'Yes',
      atCamp30DaysPlus: body['atCamp30Days+'] === 'Yes',
      reasonStationed: body.reasonStationed || '',
      otherReasons: body.otherReasons || '',
      startDt: body.startDt || '',
      stopDt: body.stopDt || '',
      otherDates: body.otherDates || '',
      onActiveDuty: body.onActiveDuty === 'Yes',
      exposureLocation: body.exposureLocation || '',
      otherExposureLocations: body.otherExposureLocations || '',
      bladderCancer: body.bladderCancer === 'Yes',
      bladderCancerDt: body.bladderCancerDt || '',
      kidneyCancer: body.kidneyCancer === 'Yes',
      kidneyCancerDt: body.kidneyCancerDt || '',
      leukemia: body.leukemia === 'Yes',
      leukemiaDt: body.leukemiaDt || '',
      liverCancer: body.liverCancer === 'Yes',
      liverCancerDt: body.liverCancerDt || '',
      multipleMyeloma: body.multipleMyeloma === 'Yes',
      multipleMyelomaDt: body.multipleMyelomaDt || '',
      nonHodgkinLymphoma: body.nonHodgkinLymphoma === 'Yes',
      nonHodgkinLymphomaDt: body.nonHodgkinLymphomaDt || '',
      otherInjury: body.otherInjury || '',
      otherInjuryDt: body.otherInjuryDt || '',
      disabilityBenefits: body.disabilityBenefits === 'Yes',
      diagnosingDoctor: body.diagnosingDoctor || '',
      diagnosingFacilityName: body.diagnosingFacilityName || '',
      diagnosingFacilityAddress: body.diagnosingFacilityAddress || '',
      diagnosingFacilityPhone: body.diagnosingFacilityPhone || '',
      treatingDoctor: body.treatingDoctor || '',
      treatingFacilityName: body.treatingFacilityName || '',
      treatingFacilityAddress: body.treatingFacilityAddress || '',
      treatingFacilityPhone: body.treatingFacilityPhone || '',
      primaryCareDoctor: body.primaryCareDoctor || '',
      primaryCareAddress: body.primaryCareAddress || '',
      primaryCarePhone: body.primaryCarePhone || '',
      otherFacilityName: body.otherFacilityName || '',
      otherDoctor: body.otherDoctor || '',
      otherFacilityAddress: body.otherFacilityAddress || '',
      otherFacilityPhone: body.otherFacilityPhone || '',
      stateOfDeath: body.stateOfDeath || '',
      causeOfDeathKnown: body.causeOfDeathKnown === 'Yes',
      causeOfDeath: body.causeOfDeath || '',
      onBehalfAuthority: body.onBehalfAuthority || ''
    };

    // Final Intake Object
    const intake = {
      meta,
      parties: [claimant, caller, emergency],
      custom
    };

    // Store raw JSON in MySQL
    const sql = 'INSERT INTO structured_intakes (intake_id, intake_json) VALUES (?, ?)';
    const values = [intake_id, JSON.stringify(intake)];
    await db.execute(sql, values);

    res.status(200).json({ success: true, message: 'Structured intake submitted', intake_id });
  } catch (err) {
    console.error('Structured Intake Error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
