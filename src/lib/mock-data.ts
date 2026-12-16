export type OrgRole="ORG_ADMIN"|"CREDENTIALING_COORDINATOR"|"PROVIDER_CONTRIBUTOR"|"READ_ONLY_AUDITOR";
export interface DemoUser{id:string;email:string;fullName:string;isPlatformAdmin:boolean;organizationId:string|null;organizationName:string|null;role:OrgRole|"PLATFORM_ADMIN"}
export const DEMO_USERS:DemoUser[]=[
{id:"usr-hes-admin-01",email:"admin@herexchangesolutions.example",fullName:"Charlsey (HES Platform Admin)",isPlatformAdmin:true,organizationId:null,organizationName:"Her Exchange Solutions HQ",role:"PLATFORM_ADMIN"},
{id:"usr-woodbridge-admin-01",email:"director@woodbridgemedical.example",fullName:"Jordan Ellis (Group Admin)",isPlatformAdmin:false,organizationId:"org-woodbridge-001",organizationName:"Woodbridge Multispecialty Medical Group (Fictional)",role:"ORG_ADMIN"},
{id:"usr-woodbridge-coord-02",email:"credentialing@woodbridgemedical.example",fullName:"Taylor Brooks (Coordinator)",isPlatformAdmin:false,organizationId:"org-woodbridge-001",organizationName:"Woodbridge Multispecialty Medical Group (Fictional)",role:"CREDENTIALING_COORDINATOR"},
{id:"usr-solo-md-03",email:"dr.chen@solohealth.example",fullName:"Dr. Kevin Chen, MD (Individual Provider)",isPlatformAdmin:false,organizationId:"org-solo-002",organizationName:"Kevin Chen Internal Medicine PLLC (Fictional)",role:"ORG_ADMIN"}
];
export const FICTIONAL_ORGANIZATIONS=[
{id:"org-woodbridge-001",name:"Woodbridge Multispecialty Medical Group (Fictional)",tierLabel:"Group Practice",groupNpi:"1881990010",locationsCount:3,providersCount:12,payerReadyCount:7,activeEnrollments:19,status:"PILOT"},
{id:"org-solo-002",name:"Kevin Chen Internal Medicine PLLC (Fictional)",tierLabel:"Individual Provider",groupNpi:"1771880021",locationsCount:1,providersCount:1,payerReadyCount:1,activeEnrollments:4,status:"ACTIVE"},
{id:"org-garden-003",name:"Garden State Ambulatory Care Network (Fictional)",tierLabel:"Healthcare Organization",groupNpi:"1661770032",locationsCount:6,providersCount:34,payerReadyCount:28,activeEnrollments:62,status:"ACTIVE"}
];
export const FICTIONAL_PROVIDERS=[
{id:"prv-101",organizationId:"org-woodbridge-001",name:"Dr. Maya Lin",credentials:"MD",specialty:"Internal Medicine",npi:"1902990001",npiLastVerified:"2026-12-01",licenseExpiry:"2027-06-30",licenseAlert:"CURRENT",caqhDue:"2027-03-10",caqhAlert:"CURRENT",malpracticeAlert:"CURRENT",readiness:"READY_TO_EXPORT",readinessReason:"All universal, conditional & payer rules passed"},
{id:"prv-102",organizationId:"org-woodbridge-001",name:"Dr. Marcus Vance",credentials:"DO",specialty:"Cardiology",npi:"1902990002",npiLastVerified:"2026-11-28",licenseExpiry:"2027-01-12",licenseAlert:"30_DAYS",caqhDue:"2027-02-10",caqhAlert:"60_DAYS",malpracticeAlert:"CURRENT",readiness:"NEEDS_ATTENTION",readinessReason:"NJ Medical License expires within 30 days (2027-01-12)"},
{id:"prv-103",organizationId:"org-woodbridge-001",name:"Sarah Jenkins",credentials:"NP",specialty:"Family Practice",npi:"1902990003",npiLastVerified:"2026-11-15",licenseExpiry:"2027-05-31",licenseAlert:"CURRENT",caqhDue:"2026-11-30",caqhAlert:"EXPIRED",malpracticeAlert:"CURRENT",readiness:"NOT_READY",readinessReason:"CAQH re-attestation expired on 2026-11-30"},
{id:"prv-104",organizationId:"org-woodbridge-001",name:"Dr. Elena Rostova",credentials:"MD",specialty:"Pediatrics",npi:"1902990004",npiLastVerified:"2026-12-03",licenseExpiry:"2027-06-30",licenseAlert:"CURRENT",caqhDue:"2027-03-25",caqhAlert:"CURRENT",malpracticeAlert:"MISSING",readiness:"NOT_READY",readinessReason:"Missing Certificate of Insurance (COI) PDF"},
{id:"prv-201",organizationId:"org-solo-002",name:"Dr. Kevin Chen",credentials:"MD",specialty:"Internal Medicine",npi:"1902990099",npiLastVerified:"2026-12-05",licenseExpiry:"2027-08-31",licenseAlert:"CURRENT",caqhDue:"2027-04-01",caqhAlert:"CURRENT",malpracticeAlert:"CURRENT",readiness:"READY_TO_EXPORT",readinessReason:"All universal, conditional & payer rules passed"}
];
export const FICTIONAL_AUDIT_LOGS=[
{id:"aud-01",organizationId:"org-woodbridge-001",timestamp:"2026-12-15 09:12 EST",actor:"Jordan Ellis (Group Admin)",action:"NPI_VERIFICATION_LOGGED",detail:"Verified Type-1 NPI 1902990001 for Dr. Maya Lin, MD (Non-expiring identifier)"},
{id:"aud-02",organizationId:"org-woodbridge-001",timestamp:"2026-12-14 16:40 EST",actor:"Taylor Brooks (Coordinator)",action:"READINESS_CHECK_EXECUTED",detail:"Evaluated 4 providers against Horizon Care Network (Fictional) v2.4 template"},
{id:"aud-03",organizationId:"org-solo-002",timestamp:"2026-12-13 11:05 EST",actor:"Dr. Kevin Chen, MD",action:"ROSTER_CSV_EXPORTED",detail:"Generated immutable roster export #EXP-2026-009 (1 provider)"}
];