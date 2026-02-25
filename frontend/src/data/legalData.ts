// Mock legal data for NyayMitra

export interface IncidentType {
  id: string;
  name: string;
  nameHi: string;
  icon: string;
}

export const incidentTypes: IncidentType[] = [
  { id: 'police', name: 'Police Related', nameHi: 'पुलिस संबंधित', icon: '👮' },
  { id: 'property', name: 'Property Dispute', nameHi: 'संपत्ति विवाद', icon: '🏠' },
  { id: 'family', name: 'Family Matter', nameHi: 'पारिवारिक मामला', icon: '👨‍👩‍👧' },
  { id: 'consumer', name: 'Consumer Complaint', nameHi: 'उपभोक्ता शिकायत', icon: '🛒' },
  { id: 'employment', name: 'Employment Issue', nameHi: 'रोजगार मुद्दा', icon: '💼' },
  { id: 'cyber', name: 'Cyber Crime', nameHi: 'साइबर अपराध', icon: '💻' },
  { id: 'domestic', name: 'Domestic Violence', nameHi: 'घरेलू हिंसा', icon: '🚨' },
  { id: 'other', name: 'Other', nameHi: 'अन्य', icon: '📋' },
];

export interface LegalGuide {
  type: string;
  classification: {
    type: string;
    severity: 'low' | 'medium' | 'high' | 'emergency';
    jurisdiction: string;
  };
  laws: Array<{
    section: string;
    name: string;
    description: string;
  }>;
  documents: string[];
  authority: string;
  timeline: string;
  steps: Array<{
    step: number;
    title: string;
    description: string;
    timeframe: string;
  }>;
}

export const legalGuides: Record<string, LegalGuide> = {
  police: {
    type: 'Criminal',
    classification: {
      type: 'Criminal',
      severity: 'high',
      jurisdiction: 'Police Station / Magistrate Court',
    },
    laws: [
      { section: 'IPC 166', name: 'Public Servant Disobeying Law', description: 'Punishment for public servant disobeying law with intent to cause injury' },
      { section: 'IPC 353', name: 'Assault on Public Servant', description: 'Assault or criminal force to deter public servant from duty' },
      { section: 'CrPC 154', name: 'FIR Registration', description: 'Every information relating to cognizable offence shall be registered' },
    ],
    documents: [
      'Identity Proof (Voter ID/Driving License)',
      'Written complaint with details',
      'Any evidence (photos, videos, witnesses)',
      'Medical report if physical harm',
    ],
    authority: 'Senior Police Officer (SP/DSP) or Judicial Magistrate',
    timeline: '7-30 days for initial action',
    steps: [
      { step: 1, title: 'Document Everything', description: 'Collect all evidence including date, time, names of officers involved, badge numbers', timeframe: 'Immediately' },
      { step: 2, title: 'File Written Complaint', description: 'Submit written complaint to Senior Superintendent of Police (SSP)', timeframe: '24-48 hours' },
      { step: 3, title: 'NHRC Complaint', description: 'File complaint with National Human Rights Commission if rights violated', timeframe: '7 days' },
      { step: 4, title: 'Legal Notice', description: 'Send legal notice through advocate if no action taken', timeframe: '15 days' },
      { step: 5, title: 'Court Petition', description: 'File writ petition in High Court under Article 226', timeframe: '30 days' },
    ],
  },
  property: {
    type: 'Civil',
    classification: {
      type: 'Civil',
      severity: 'medium',
      jurisdiction: 'Civil Court / Revenue Court',
    },
    laws: [
      { section: 'Transfer of Property Act 1882', name: 'Property Transfer', description: 'Governs transfer of property by sale, mortgage, lease' },
      { section: 'IPC 420', name: 'Cheating', description: 'Cheating and dishonestly inducing delivery of property' },
      { section: 'IPC 406', name: 'Criminal Breach of Trust', description: 'Punishment for criminal breach of trust' },
    ],
    documents: [
      'Property Documents (Sale Deed, Registry)',
      'Proof of Ownership',
      'Photographs of Property',
      'Revenue Records (Khata, Khasra)',
      'Any agreement or MoU',
    ],
    authority: 'Civil Court / Tehsildar / SDM',
    timeline: '6 months to 2 years',
    steps: [
      { step: 1, title: 'Gather Documents', description: 'Collect all property related documents and records', timeframe: '1 week' },
      { step: 2, title: 'Legal Notice', description: 'Send legal notice to the opposing party through advocate', timeframe: '15 days' },
      { step: 3, title: 'Mediation', description: 'Attempt mediation or settlement through Lok Adalat', timeframe: '1-2 months' },
      { step: 4, title: 'File Civil Suit', description: 'File suit in Civil Court for declaration/possession', timeframe: '3-6 months' },
      { step: 5, title: 'Interim Relief', description: 'Apply for temporary injunction if urgent', timeframe: 'During suit' },
    ],
  },
  consumer: {
    type: 'Civil',
    classification: {
      type: 'Civil',
      severity: 'low',
      jurisdiction: 'Consumer Forum / Commission',
    },
    laws: [
      { section: 'Consumer Protection Act 2019', name: 'Consumer Rights', description: 'Protects consumers against unfair trade practices' },
      { section: 'Section 35', name: 'Consumer Commission', description: 'Jurisdiction of Consumer Disputes Redressal Commission' },
    ],
    documents: [
      'Purchase Bill/Invoice',
      'Product/Service Details',
      'Warranty/Guarantee Card',
      'Communication with Seller',
      'Photos of Defective Product',
    ],
    authority: 'Consumer Forum (District/State/National)',
    timeline: '3-6 months',
    steps: [
      { step: 1, title: 'Written Complaint to Seller', description: 'Send written complaint via email/registered post', timeframe: '7 days' },
      { step: 2, title: 'Consumer Helpline', description: 'Call National Consumer Helpline 1915', timeframe: 'Immediately' },
      { step: 3, title: 'File Complaint Online', description: 'File complaint on consumerhelpline.gov.in', timeframe: '15 days' },
      { step: 4, title: 'Consumer Forum', description: 'File case in District Consumer Forum', timeframe: '30-45 days' },
      { step: 5, title: 'Follow Up', description: 'Attend hearings and provide evidence', timeframe: 'Ongoing' },
    ],
  },
  domestic: {
    type: 'Criminal',
    classification: {
      type: 'Criminal',
      severity: 'emergency',
      jurisdiction: 'Police Station / Protection Officer / Magistrate',
    },
    laws: [
      { section: 'Protection of Women from Domestic Violence Act 2005', name: 'DV Act', description: 'Protection from physical, emotional, economic abuse' },
      { section: 'IPC 498A', name: 'Cruelty by Husband', description: 'Cruelty by husband or relatives of husband' },
      { section: 'IPC 304B', name: 'Dowry Death', description: 'Death of woman within 7 years of marriage' },
    ],
    documents: [
      'Identity Proof',
      'Marriage Certificate',
      'Medical Reports (if injuries)',
      'Photos of Injuries',
      'Witness Statements',
    ],
    authority: 'Women Helpline 181 / Police / Protection Officer',
    timeline: 'Immediate to 48 hours for protection order',
    steps: [
      { step: 1, title: 'Seek Safety', description: 'Move to safe location - relatives house or shelter home', timeframe: 'Immediately' },
      { step: 2, title: 'Women Helpline', description: 'Call Women Helpline 181 or Police 100', timeframe: 'Immediately' },
      { step: 3, title: 'Medical Examination', description: 'Get medical examination if physically hurt', timeframe: '24 hours' },
      { step: 4, title: 'Protection Officer', description: 'Contact Protection Officer for assistance', timeframe: '48 hours' },
      { step: 5, title: 'Protection Order', description: 'Apply for protection order under DV Act', timeframe: '3-7 days' },
    ],
  },
  cyber: {
    type: 'Criminal',
    classification: {
      type: 'Criminal',
      severity: 'high',
      jurisdiction: 'Cyber Crime Cell / Police Station',
    },
    laws: [
      { section: 'IT Act 2000 Sec 66', name: 'Computer Related Offences', description: 'Hacking, identity theft, data theft' },
      { section: 'IT Act Sec 66C', name: 'Identity Theft', description: 'Using password or unique identification of another person' },
      { section: 'IT Act Sec 67', name: 'Publishing Obscene Material', description: 'Publishing or transmitting obscene material electronically' },
    ],
    documents: [
      'Screenshots of Incident',
      'URLs and Website Details',
      'Bank Statements (if financial fraud)',
      'Email Headers',
      'Device Information',
    ],
    authority: 'Cyber Crime Cell / cybercrime.gov.in',
    timeline: '15-60 days',
    steps: [
      { step: 1, title: 'Preserve Evidence', description: 'Take screenshots, save URLs, do not delete messages', timeframe: 'Immediately' },
      { step: 2, title: 'Report Online', description: 'File complaint on cybercrime.gov.in', timeframe: '24 hours' },
      { step: 3, title: 'Bank Notification', description: 'Inform bank if financial fraud (call 1930)', timeframe: 'Immediately' },
      { step: 4, title: 'Cyber Cell', description: 'Visit local Cyber Crime Cell with evidence', timeframe: '48 hours' },
      { step: 5, title: 'Follow Up', description: 'Track complaint status and provide additional info', timeframe: 'Weekly' },
    ],
  },
  family: {
    type: 'Civil',
    classification: {
      type: 'Civil',
      severity: 'medium',
      jurisdiction: 'Family Court',
    },
    laws: [
      { section: 'Hindu Marriage Act 1955', name: 'Marriage & Divorce', description: 'Governs marriage, divorce, maintenance among Hindus' },
      { section: 'Special Marriage Act 1954', name: 'Inter-faith Marriage', description: 'Civil marriage between any two individuals' },
      { section: 'Hindu Succession Act 1956', name: 'Inheritance', description: 'Rights of inheritance and succession' },
    ],
    documents: [
      'Marriage Certificate',
      'Identity Proofs of Both Parties',
      'Address Proof',
      'Income Documents',
      'Children Birth Certificates',
    ],
    authority: 'Family Court',
    timeline: '6 months to 2 years',
    steps: [
      { step: 1, title: 'Consult Family Lawyer', description: 'Get legal advice on your specific situation', timeframe: '1 week' },
      { step: 2, title: 'Mediation', description: 'Try family mediation center for amicable resolution', timeframe: '1-2 months' },
      { step: 3, title: 'Legal Notice', description: 'Send legal notice if mediation fails', timeframe: '15 days' },
      { step: 4, title: 'File Petition', description: 'File appropriate petition in Family Court', timeframe: '1 month' },
      { step: 5, title: 'Court Proceedings', description: 'Attend hearings and follow court procedure', timeframe: 'Ongoing' },
    ],
  },
  employment: {
    type: 'Civil',
    classification: {
      type: 'Civil',
      severity: 'medium',
      jurisdiction: 'Labour Court / Industrial Tribunal',
    },
    laws: [
      { section: 'Industrial Disputes Act 1947', name: 'Labour Disputes', description: 'Resolution of industrial disputes' },
      { section: 'Payment of Wages Act 1936', name: 'Wage Payment', description: 'Timely payment of wages' },
      { section: 'Shops and Establishments Act', name: 'Working Conditions', description: 'Working hours, leave, conditions' },
    ],
    documents: [
      'Appointment Letter',
      'Salary Slips',
      'Employment Contract',
      'ID Card',
      'Communication with Employer',
    ],
    authority: 'Labour Commissioner / Labour Court',
    timeline: '3-12 months',
    steps: [
      { step: 1, title: 'Internal Grievance', description: 'Raise complaint with HR/Management in writing', timeframe: '1 week' },
      { step: 2, title: 'Labour Commissioner', description: 'File complaint with Labour Commissioner', timeframe: '15 days' },
      { step: 3, title: 'Conciliation', description: 'Attend conciliation proceedings', timeframe: '1-2 months' },
      { step: 4, title: 'Labour Court', description: 'File case in Labour Court if unresolved', timeframe: '3 months' },
      { step: 5, title: 'Follow Proceedings', description: 'Attend hearings and provide evidence', timeframe: 'Ongoing' },
    ],
  },
  other: {
    type: 'General',
    classification: {
      type: 'General',
      severity: 'low',
      jurisdiction: 'Depends on nature of issue',
    },
    laws: [
      { section: 'Constitution of India', name: 'Fundamental Rights', description: 'Basic rights guaranteed to all citizens' },
      { section: 'Right to Information Act 2005', name: 'RTI', description: 'Right to seek information from public authorities' },
    ],
    documents: [
      'Identity Proof',
      'Relevant Documents',
      'Written Description of Issue',
    ],
    authority: 'Appropriate Authority based on nature',
    timeline: 'Varies',
    steps: [
      { step: 1, title: 'Identify Issue Type', description: 'Clearly define the nature of your legal issue', timeframe: '1 day' },
      { step: 2, title: 'Seek Legal Advice', description: 'Consult a lawyer for proper guidance', timeframe: '1 week' },
      { step: 3, title: 'File RTI if needed', description: 'Use RTI to get information from government bodies', timeframe: '30 days' },
      { step: 4, title: 'Approach Authority', description: 'Contact appropriate authority with complaint', timeframe: '15 days' },
      { step: 5, title: 'Escalate if needed', description: 'Approach higher authority or court', timeframe: 'As required' },
    ],
  },
};

export interface DocumentTemplate {
  id: string;
  name: string;
  nameHi: string;
  category: string;
  description: string;
  fields: Array<{
    id: string;
    label: string;
    type: 'text' | 'textarea' | 'date' | 'number';
    placeholder?: string;
    required?: boolean;
  }>;
}

export const documentTemplates: DocumentTemplate[] = [
  {
    id: 'fir-draft',
    name: 'FIR Draft',
    nameHi: 'FIR प्रारूप',
    category: 'Court Filings',
    description: 'First Information Report draft for police complaint',
    fields: [
      { id: 'complainantName', label: 'Complainant Name', type: 'text', required: true },
      { id: 'complainantAddress', label: 'Address', type: 'textarea', required: true },
      { id: 'incidentDate', label: 'Date of Incident', type: 'date', required: true },
      { id: 'incidentPlace', label: 'Place of Incident', type: 'text', required: true },
      { id: 'accusedName', label: 'Accused Name (if known)', type: 'text' },
      { id: 'incidentDetails', label: 'Incident Details', type: 'textarea', required: true },
      { id: 'witnesses', label: 'Witnesses (if any)', type: 'textarea' },
    ],
  },
  {
    id: 'legal-notice',
    name: 'Legal Notice',
    nameHi: 'कानूनी नोटिस',
    category: 'Notices',
    description: 'Formal legal notice to opposing party',
    fields: [
      { id: 'senderName', label: 'Sender Name', type: 'text', required: true },
      { id: 'senderAddress', label: 'Sender Address', type: 'textarea', required: true },
      { id: 'recipientName', label: 'Recipient Name', type: 'text', required: true },
      { id: 'recipientAddress', label: 'Recipient Address', type: 'textarea', required: true },
      { id: 'subject', label: 'Subject', type: 'text', required: true },
      { id: 'facts', label: 'Statement of Facts', type: 'textarea', required: true },
      { id: 'demand', label: 'Legal Demand', type: 'textarea', required: true },
      { id: 'timeline', label: 'Response Timeline (days)', type: 'number', placeholder: '15' },
    ],
  },
  {
    id: 'rental-agreement',
    name: 'Rental Agreement',
    nameHi: 'किराया समझौता',
    category: 'Agreements',
    description: 'Standard rental/lease agreement',
    fields: [
      { id: 'landlordName', label: 'Landlord Name', type: 'text', required: true },
      { id: 'landlordAddress', label: 'Landlord Address', type: 'textarea', required: true },
      { id: 'tenantName', label: 'Tenant Name', type: 'text', required: true },
      { id: 'tenantAddress', label: 'Tenant Permanent Address', type: 'textarea', required: true },
      { id: 'propertyAddress', label: 'Rental Property Address', type: 'textarea', required: true },
      { id: 'rentAmount', label: 'Monthly Rent (₹)', type: 'number', required: true },
      { id: 'securityDeposit', label: 'Security Deposit (₹)', type: 'number', required: true },
      { id: 'startDate', label: 'Agreement Start Date', type: 'date', required: true },
      { id: 'duration', label: 'Agreement Duration (months)', type: 'number', placeholder: '11' },
    ],
  },
  {
    id: 'consumer-complaint',
    name: 'Consumer Complaint',
    nameHi: 'उपभोक्ता शिकायत',
    category: 'Court Filings',
    description: 'Complaint for Consumer Forum',
    fields: [
      { id: 'complainantName', label: 'Complainant Name', type: 'text', required: true },
      { id: 'complainantAddress', label: 'Address', type: 'textarea', required: true },
      { id: 'respondentName', label: 'Seller/Company Name', type: 'text', required: true },
      { id: 'respondentAddress', label: 'Seller Address', type: 'textarea', required: true },
      { id: 'productService', label: 'Product/Service Details', type: 'textarea', required: true },
      { id: 'purchaseDate', label: 'Date of Purchase', type: 'date', required: true },
      { id: 'amount', label: 'Amount Paid (₹)', type: 'number', required: true },
      { id: 'grievance', label: 'Grievance Details', type: 'textarea', required: true },
      { id: 'relief', label: 'Relief Sought', type: 'textarea', required: true },
    ],
  },
  {
    id: 'affidavit',
    name: 'General Affidavit',
    nameHi: 'शपथ पत्र',
    category: 'Property',
    description: 'Sworn statement for various purposes',
    fields: [
      { id: 'deponentName', label: 'Deponent Name', type: 'text', required: true },
      { id: 'fatherName', label: "Father's/Husband's Name", type: 'text', required: true },
      { id: 'age', label: 'Age', type: 'number', required: true },
      { id: 'address', label: 'Address', type: 'textarea', required: true },
      { id: 'purpose', label: 'Purpose of Affidavit', type: 'text', required: true },
      { id: 'statements', label: 'Statements (one per line)', type: 'textarea', required: true },
    ],
  },
];

export interface LegalQA {
  id: string;
  question: string;
  questionHi: string;
  answer: string;
  answerHi: string;
  category: string;
  laws: string[];
}

export const legalQAs: LegalQA[] = [
  {
    id: '1',
    question: 'What is Section 420 IPC?',
    questionHi: 'धारा 420 IPC क्या है?',
    answer: 'Section 420 IPC deals with cheating and dishonestly inducing delivery of property. If someone deceives you to gain property or money, they can be punished with imprisonment up to 7 years and fine. This is a cognizable and non-bailable offense.',
    answerHi: 'धारा 420 IPC धोखाधड़ी और बेईमानी से संपत्ति प्राप्त करने से संबंधित है। यदि कोई आपको धोखा देकर संपत्ति या पैसा लेता है, तो उसे 7 साल तक की कैद और जुर्माना हो सकता है। यह संज्ञेय और गैर-जमानती अपराध है।',
    category: 'Criminal Law',
    laws: ['IPC Section 420', 'IPC Section 415'],
  },
  {
    id: '2',
    question: 'What are my rights during arrest?',
    questionHi: 'गिरफ्तारी के दौरान मेरे क्या अधिकार हैं?',
    answer: 'During arrest: 1) Right to know grounds of arrest, 2) Right to inform family/friend, 3) Right to legal counsel, 4) Right to be produced before magistrate within 24 hours, 5) Right against torture, 6) Right to medical examination. Police cannot arrest without warrant for bailable offenses.',
    answerHi: 'गिरफ्तारी के दौरान: 1) गिरफ्तारी का कारण जानने का अधिकार, 2) परिवार/मित्र को सूचित करने का अधिकार, 3) वकील का अधिकार, 4) 24 घंटे में मजिस्ट्रेट के सामने पेश होने का अधिकार, 5) यातना के विरुद्ध अधिकार, 6) चिकित्सा जांच का अधिकार।',
    category: 'Criminal Procedure',
    laws: ['CrPC Section 50', 'CrPC Section 56', 'Article 22'],
  },
  {
    id: '3',
    question: 'How to file a consumer complaint?',
    questionHi: 'उपभोक्ता शिकायत कैसे दर्ज करें?',
    answer: 'You can file consumer complaint: 1) Call 1915 National Consumer Helpline, 2) Online at consumerhelpline.gov.in or edaakhil.nic.in, 3) District Consumer Forum for claims up to ₹1 crore, 4) State Commission for ₹1-10 crore, 5) National Commission for above ₹10 crore. Court fee is nominal.',
    answerHi: 'उपभोक्ता शिकायत: 1) 1915 राष्ट्रीय उपभोक्ता हेल्पलाइन पर कॉल करें, 2) consumerhelpline.gov.in पर ऑनलाइन, 3) ₹1 करोड़ तक के दावों के लिए जिला फोरम, 4) ₹1-10 करोड़ के लिए राज्य आयोग, 5) ₹10 करोड़ से अधिक के लिए राष्ट्रीय आयोग।',
    category: 'Consumer Rights',
    laws: ['Consumer Protection Act 2019', 'Section 35'],
  },
  {
    id: '4',
    question: 'What is the process for bail?',
    questionHi: 'जमानत की प्रक्रिया क्या है?',
    answer: 'Bail process: 1) For bailable offenses - bail is a right, apply at police station, 2) For non-bailable - file application in court, 3) Anticipatory bail - before arrest, apply in Sessions/High Court, 4) Regular bail - after arrest, 5) Interim bail - temporary relief. Bail bond and surety required.',
    answerHi: 'जमानत प्रक्रिया: 1) जमानती अपराधों के लिए - जमानत अधिकार है, थाने में आवेदन करें, 2) गैर-जमानती के लिए - अदालत में आवेदन, 3) अग्रिम जमानत - गिरफ्तारी से पहले, सत्र/उच्च न्यायालय में, 4) नियमित जमानत - गिरफ्तारी के बाद, 5) अंतरिम जमानत - अस्थायी राहत।',
    category: 'Criminal Procedure',
    laws: ['CrPC Section 436', 'CrPC Section 437', 'CrPC Section 438'],
  },
  {
    id: '5',
    question: 'How to file RTI application?',
    questionHi: 'RTI आवेदन कैसे दाखिल करें?',
    answer: 'RTI can be filed: 1) Online at rtionline.gov.in (₹10 fee), 2) By post with ₹10 postal order/demand draft, 3) BPL applicants are exempt from fee, 4) Response must come within 30 days, 5) First appeal to appellate authority within 30 days, 6) Second appeal to Information Commission.',
    answerHi: 'RTI दाखिल करें: 1) rtionline.gov.in पर ऑनलाइन (₹10 शुल्क), 2) डाक द्वारा ₹10 पोस्टल ऑर्डर के साथ, 3) BPL आवेदक शुल्क से मुक्त, 4) 30 दिनों में जवाब आना चाहिए, 5) 30 दिनों में अपीलीय प्राधिकारी को पहली अपील, 6) सूचना आयोग को दूसरी अपील।',
    category: 'Administrative Law',
    laws: ['RTI Act 2005', 'Section 6', 'Section 7'],
  },
];

export const indianStates = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry',
];

export const emergencyHelplines = [
  { name: 'Police', number: '100', icon: '👮' },
  { name: 'Women Helpline', number: '181', icon: '👩' },
  { name: 'Child Helpline', number: '1098', icon: '👶' },
  { name: 'Cyber Crime', number: '1930', icon: '💻' },
  { name: 'National Emergency', number: '112', icon: '🚨' },
  { name: 'Legal Aid', number: '15100', icon: '⚖️' },
];