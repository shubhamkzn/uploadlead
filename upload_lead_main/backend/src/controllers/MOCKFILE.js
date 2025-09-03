const formData = {
  caseLeadId: generateCaseId(),                     // ✅ server-side
  
  // Campaign
  lpCampaignId: input.lpCampaignId || '',
  lpSupplierId: input.lpSupplierId || '',
  lpKey: input.lpKey || '',

  // Basic Info
  ipAddress: input.ipAddress || '',
  firstName: input.firstName || '',
  lastName: input.lastName || '',
  email: input.email || '',
  phoneNumber: input.phone1 || '',
  dateOfBirth: input.dateOfBirth || '',
  ssid: input.ssid || '',
  trustedForm: input.trustedForm || '',

  // Address
  street: input.street || '',
  city: input.city || '',
  state: input.state || '',
  zip: input.zip || '',
  county: input.county || '',

  // Medical / Exposure
  diagnosis: input.diagnosis || '',
  otherCancerType: input.otherCancerType || '',
  exposureStartDate: input.exposureStartDate || '',
  exposureEndDate: input.exposureEndDate || '',
  exposureLocation: input.exposureLocation || '',
  militaryBase: input.militaryBase || '',
  branchOfService: input.branchOfService || '',
  yearsOfService: input.yearsOfService || '',
  isDiagnosed: input.isDiagnosed || '',
  isDeceased: input.isDeceased || '',
  deathDate: input.deathDate || '',

  // Legal
  attorneyId: input.attorneyId || '',                // optional or server-side
  retainerStatus: input.retainerStatus || '',
  notes: input.notes || '',
  status: input.status || 'NEW',                     // ✅ default
  
  // Meta
  source: input.source || 'web',                     // ✅ default
  userAgent: req.headers['user-agent'] || '',        // ✅ server-side
  submissionDate: new Date().toISOString(),          // ✅ server-side
  leadprosperRequestId: input.leadprosperRequestId || '',

  // File Metadata
  uploadedFiles: input.uploadedFiles || [],
  extraData: input.extraData || {}
};
