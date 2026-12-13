// Certifications the curriculum maps to. Skills list these codes in `certs`; the Progress screen
// shows readiness for each as the share of stars earned across the skills tagged with it.
export const CERTS = [
  { id: 'CC', name: 'ISC2 Certified in Cybersecurity', short: 'ISC2 CC', body: 'ISC2', tier: 'Entry' },
  { id: 'SECPLUS', name: 'CompTIA Security+', short: 'Security+', body: 'CompTIA', tier: 'Entry' },
  { id: 'CYSA', name: 'CompTIA CySA+', short: 'CySA+', body: 'CompTIA', tier: 'Practitioner' },
  { id: 'PENTESTPLUS', name: 'CompTIA PenTest+', short: 'PenTest+', body: 'CompTIA', tier: 'Practitioner' },
  { id: 'ISO27001', name: 'ISO/IEC 27001 Lead Implementer / Lead Auditor', short: 'ISO 27001 LI/LA', body: 'PECB and others', tier: 'Practitioner' },
  { id: 'OSCP', name: 'OffSec Certified Professional', short: 'OSCP', body: 'OffSec', tier: 'Specialist' },
  { id: 'GICSP', name: 'GIAC Global Industrial Cyber Security Professional', short: 'GICSP', body: 'GIAC', tier: 'Specialist' },
  { id: 'ISA62443', name: 'ISA/IEC 62443 Cybersecurity certificates', short: 'ISA/IEC 62443', body: 'ISA', tier: 'Specialist' },
  { id: 'PSP', name: 'ASIS Physical Security Professional', short: 'ASIS PSP', body: 'ASIS', tier: 'Specialist' },
  { id: 'CCSP', name: 'ISC2 Certified Cloud Security Professional', short: 'CCSP', body: 'ISC2', tier: 'Professional' },
  { id: 'CISA', name: 'ISACA Certified Information Systems Auditor', short: 'CISA', body: 'ISACA', tier: 'Professional' },
  { id: 'CISM', name: 'ISACA Certified Information Security Manager', short: 'CISM', body: 'ISACA', tier: 'Professional' },
  { id: 'CRISC', name: 'ISACA Certified in Risk and Information Systems Control', short: 'CRISC', body: 'ISACA', tier: 'Professional' },
  { id: 'CISSP', name: 'ISC2 CISSP', short: 'CISSP', body: 'ISC2', tier: 'Professional' },
  { id: 'CPP', name: 'ASIS Certified Protection Professional', short: 'ASIS CPP', body: 'ASIS', tier: 'Expert' },
  { id: 'ISSAP', name: 'ISC2 CISSP-ISSAP (Architecture)', short: 'CISSP-ISSAP', body: 'ISC2', tier: 'Expert' },
];
export const certById = (id) => CERTS.find((c) => c.id === id);
