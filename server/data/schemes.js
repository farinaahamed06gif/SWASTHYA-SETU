export const SCHEMES = [
  {
    id: 'scheme-swasthya-sathi',
    title: 'Swasthya Sathi Cashless Hospitalization',
    category: 'Cashless Treatment',
    badge: '₹5 Lakh / Family / Year',
    issuedDate: 'Active • Updated Dec 2026',
    summary:
      'Cashless secondary and tertiary treatment up to ₹5 lakh per family per year for Chakpachuria & block residents with smart card coverage.',
    eligibility:
      'All West Bengal resident families with a valid Swasthya Sathi Smart Card (or enrolment slip at block camp).',
    documentsNeeded: 'Swasthya Sathi Card, Aadhaar Card, and previous OPD prescription if available.',
    hospitalIds: [
      'hosp-chakpachuria-rhc',
      'hosp-kalyan-bphu',
      'hosp-maa-sharda',
      'hosp-vivekananda-eye',
      'hosp-jan-seva',
      'hosp-nabajiban-heart',
    ],
    isUnreadDefault: true,
  },
  {
    id: 'scheme-janani-matri',
    title: 'Janani Suraksha & Matri Ma Maternal Support',
    category: 'Maternal & Child',
    badge: 'Free Delivery + Transport',
    issuedDate: 'New Camp • Dec 2026',
    summary:
      'Free antenatal checkups, iron-folic supplements, cashless normal/C-section delivery, newborn care, and drop-back support for expectant mothers.',
    eligibility:
      'Pregnant women in Chakpachuria and surrounding gram panchayats registered under MCP card / ASHA worker.',
    documentsNeeded: 'Mother & Child Protection (MCP) Card, Aadhaar, and Bank Passbook copy.',
    hospitalIds: [
      'hosp-chakpachuria-rhc',
      'hosp-anandapur-clinic',
      'hosp-kalyan-bphu',
      'hosp-maa-sharda',
      'hosp-jan-seva',
    ],
    isUnreadDefault: true,
  },
  {
    id: 'scheme-free-drugs-diag',
    title: 'Free Essential Medicines & Diagnostic Tests',
    category: 'Free Medicines & Labs',
    badge: '100% Free OPD Drugs & Labs',
    issuedDate: 'Ongoing • Town Facility Notice',
    summary:
      'Zero-cost essential generic medicines, CBC, blood sugar, malaria/dengue rapid tests, and basic X-ray/USG referrals at participating local units.',
    eligibility:
      'Any outpatient visiting participating Chakpachuria & Kalyan Block public health units with an OPD ticket.',
    documentsNeeded: 'Hospital OPD Slip and Doctor Prescription.',
    hospitalIds: [
      'hosp-chakpachuria-rhc',
      'hosp-gramin-arogya',
      'hosp-kalyan-bphu',
      'hosp-jan-seva',
    ],
    isUnreadDefault: true,
  },
  {
    id: 'scheme-ncd-chronic',
    title: 'Rural Diabetes, Hypertension & Heart Care (NCD)',
    category: 'Chronic Disease Care',
    badge: 'Monthly Free Refills & ECG',
    issuedDate: 'Weekly Clinic • Wed & Sat',
    summary:
      'Regular blood pressure, HbA1c/glucose monitoring, ECG screening, and subsidized chronic medication refills for diabetes and heart patients.',
    eligibility:
      'Adults aged 30+ or patients diagnosed with Diabetes, Hypertension, Asthma, or Thyroid disorders.',
    documentsNeeded: 'NCD Health Card or previous prescription + Aadhaar.',
    hospitalIds: [
      'hosp-gramin-arogya',
      'hosp-nabajiban-heart',
      'hosp-chakpachuria-rhc',
    ],
    isUnreadDefault: false,
  },
  {
    id: 'scheme-chokher-alo',
    title: 'Chokher Alo — Free Eye Screening & Cataract Care',
    category: 'Vision & Senior Care',
    badge: 'Free Glasses & Surgery',
    issuedDate: 'Camp Open • Chakpachuria Zone',
    summary:
      'Free vision testing, reading spectacles for senior citizens, and cashless cataract surgery referrals near Chakpachuria.',
    eligibility:
      'Senior citizens and rural residents experiencing blurred vision, cataract symptoms, or needing prescription glasses.',
    documentsNeeded: 'Aadhaar Card or Voter ID.',
    hospitalIds: [
      'hosp-vivekananda-eye',
      'hosp-jan-seva',
    ],
    isUnreadDefault: false,
  },
];
