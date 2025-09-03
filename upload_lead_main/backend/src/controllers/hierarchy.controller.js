export const getHierarchy = (req, res) => {
  const hierarchy = [
    {
      name: "AEA Affiliates",
      tier: 1,
      children: [
        {
          name: "Personal Injury",
          tier: 2,
          children: []
        }
      ]
    },
    {
      name: "APEX",
      tier: 1,
      children: [
        {
          name: "Camp L",
          tier: 2,
          children: [
            { name: "RobinLugo2", tier: 3, children: [] },
            { name: "Pulaski", tier: 3, children: [] }
          ]
        },
        {
          name: "Talcum",
          tier: 2,
          children: [
            { name: "Talcum", tier: 3, children: [] }
          ]
        }
      ]
    },
    {
      name: "AX",
      tier: 1,
      children: [
        {
          name: "AX_AFFF",
          tier: 2,
          children: []
        }
      ]
    },
    {
      name: "CHANNEL",
      tier: 1,
      children: [
        {
          name: "Camp L",
          tier: 2,
          children: [
            { name: "Bursor & Fisher - Q2", tier: 3, children: [] },
            { name: "RobinJOX", tier: 3, children: [] }
          ]
        }
      ]
    },
    {
      name: "Company 305",
      tier: 1,
      children: [
        { name: "Hair Relaxer CPA", tier: 2, children: [] },
        { name: "AFFF CPA", tier: 2, children: [] },
        { name: "Uber Lyft Abuse CPA", tier: 2, children: [] },
        { name: "Depo Provera CPA", tier: 2, children: [] }
      ]
    },
    {
      name: "Email Agency",
      tier: 1,
      children: [
        { name: "AFFF", tier: 2, children: [] }
      ]
    },
    {
      name: "Express",
      tier: 1,
      children: [
        {
          name: "Express Zantac",
          tier: 2,
          children: []
        },
        {
          name: "Express NEC",
          tier: 2,
          children: []
        },
        {
          name: "Depo Provera",
          tier: 2,
          children: []
        },
        {
          name: "NLD",
          tier: 2,
          children: [
            { name: "NLD_AFFF", tier: 3, children: [] },
            { name: "Camp_Lejeune", tier: 3, children: [] },
            { name: "Zantac", tier: 3, children: [] }
          ]
        },
        {
          name: "JRI",
          tier: 2,
          children: [
            { name: "JRI_Powerport", tier: 3, children: [] },
            { name: "JRI_Roundup", tier: 3, children: [] },
            {
              name: "High Intent",
              tier: 3,
              children: [
                { name: "Roundup", tier: 4, children: [] }
              ]
            }
          ]
        },
        {
          name: "RLM",
          tier: 2,
          children: [
            { name: "Zantac", tier: 3, children: [] },
            { name: "PFAS", tier: 3, children: [] },
            { name: "NEC", tier: 3, children: [] }
          ]
        }
      ]
    },
    {
      name: "OnPointLegalLeads",
      tier: 1,
      children: [
        { name: "PFAS", tier: 2, children: [] },
        { name: "Depo Provera", tier: 2, children: [] }
      ]
    },
    {
      name: "Shapiro Law - Depo",
      tier: 1,
      children: [
        { name: "Shapiro Law - Depo", tier: 2, children: [] }
      ]
    },
    {
      name: "The legalLeads",
      tier: 1,
      children: [
        { name: "PFAS", tier: 2, children: [] },
        { name: "NEC", tier: 2, children: [] },
        { name: "Paraquat", tier: 2, children: [] },
        { name: "Roundup", tier: 2, children: [] },
        { name: "Hernia Mesh", tier: 2, children: [] },
        { name: "Depo", tier: 2, children: [] },
        { name: "Ozempic", tier: 2, children: [] },
        { name: "Hair Relaxer", tier: 2, children: [] },
        { name: "ID Verification", tier: 2, children: [] },
        { name: "Powerport", tier: 2, children: [] }
      ]
    }
  ];

  res.status(200).json({ success: true, data: hierarchy });
};
