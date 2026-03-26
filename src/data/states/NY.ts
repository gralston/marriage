import { StateMarriageRecords } from "@/types";

export const NY: StateMarriageRecords = {
  stateCode: "NY",
  stateName: "New York",
  recordStructure: "mixed",
  stateOffice: {
    name: "New York State Department of Health — Vital Records",
    address: "PO Box 2602, Albany, NY 12220-2602",
    phone: "(518) 474-3077",
    website: "https://www.health.ny.gov/vital_records/marriage.htm",
    hours: "Monday–Friday 8:30 AM – 4:30 PM ET",
    recordsFrom: 1880,
    notes: "State DOH has records for marriages outside NYC from 1880. For NYC marriages, contact the NYC City Clerk's Office.",
  },
  stateRequestMethods: {
    online: {
      url: "https://www.vitalchek.com/v/vital-records/new-york",
      provider: "vitalchek",
      fee: 30,
      additionalFee: 14.50,
      notes: "VitalChek is an authorized online vendor. NYC marriages must be ordered separately through the NYC City Clerk.",
    },
    mail: {
      address: "Vital Records Section, PO Box 2602, Albany, NY 12220-2602",
      processingTime: "6–8 weeks",
      fee: 30,
      notes: "Include a photocopy of your ID and a check or money order payable to New York State Department of Health.",
    },
    inPerson: {
      locations: "NYS DOH Vital Records, Empire State Plaza, Corning Tower, Albany, NY 12237",
      processingTime: "Same day if records available",
      fee: 30,
    },
  },
  countyInfo: {
    officeTitle: "City or Town Clerk",
    directoryUrl: "https://www.dos.ny.gov/lg/localgovs.html",
    notes: "Marriage certificates are also available from the city or town clerk where the marriage license was issued. For NYC marriages, contact the NYC City Clerk at (212) 669-2400 or visit cityclerk.nyc.gov.",
  },
  fees: {
    stateFee: 30,
    countyFeeRange: "$10–$30",
    paymentMethods: ["credit card", "check", "money order"],
  },
  requirements: {
    primaryId: [
      "Valid driver's license or state ID",
      "US passport",
      "Military ID",
    ],
    eligibleRequestors: [
      "Either spouse named on the certificate",
      "An immediate family member",
      "A legal representative with proper documentation",
      "An attorney with a signed authorization letter",
    ],
    acceptableIdUrl: "https://www.health.ny.gov/vital_records/marriage.htm",
    notes: "NYC marriages have a separate request process through the NYC City Clerk's Office.",
  },
  feeWaivers: [
    {
      eligibility: "Applicants who need the record for public assistance, Social Security, or veterans benefits",
      howToClaim: "Indicate on your application that the record is needed for public assistance, Social Security, or VA benefits. No fee is charged for these purposes.",
      citation: "New York Public Health Law § 4174",
    },
    {
      eligibility: "Indigent individuals who cannot afford the fee",
      howToClaim: "Submit a written request explaining financial hardship. The city or town clerk may waive the fee at their discretion.",
    },
  ],
  specialNotes: [
    "NYC marriages: Contact the NYC City Clerk's Office at (212) 669-2400 or cityclerk.nyc.gov. The state DOH does NOT have NYC marriage records.",
    "New York has had marriage equality since July 24, 2011.",
  ],
  noIdWorkaround: "Contact the NYS DOH at (518) 474-3077 or the local city/town clerk to discuss alternative identification options.",
  lastVerified: "2025-03-01",
};
