import { StateMarriageRecords } from "@/types";

export const CA: StateMarriageRecords = {
  stateCode: "CA",
  stateName: "California",
  recordStructure: "mixed",
  stateOffice: {
    name: "California Department of Public Health (CDPH)",
    address: "PO Box 997410, Sacramento, CA 95899-7410",
    phone: "(916) 445-2684",
    website: "https://www.cdph.ca.gov/Programs/CHSI/Pages/Vital-Records.aspx",
    hours: "Monday–Friday 8:00 AM – 4:00 PM PT",
    recordsFrom: 1905,
    notes: "State office has records from 1905. For marriages before 1905, contact the county clerk where the marriage took place.",
  },
  stateRequestMethods: {
    online: {
      url: "https://www.vitalchek.com/v/vital-records/california",
      provider: "vitalchek",
      fee: 18,
      additionalFee: 13.75,
      notes: "VitalChek is the authorized online vendor for California vital records.",
    },
    mail: {
      address: "California CDPH – Vital Records, PO Box 997410, Sacramento, CA 95899-7410",
      processingTime: "4–6 weeks",
      fee: 18,
      notes: "Include a photocopy of your ID and a check or money order payable to CDPH Vital Records.",
    },
    inPerson: {
      locations: "CDPH Sacramento Office, 1501 Capitol Ave, Sacramento, CA 95814",
      processingTime: "Same day (walk-in services available)",
      fee: 18,
    },
  },
  countyInfo: {
    officeTitle: "County Clerk-Recorder",
    directoryUrl: "https://www.sos.ca.gov/registries/elections-interest/county-clerks",
    notes: "Marriage certificates can also be obtained from the county clerk-recorder in the county where the marriage license was issued. County fees may differ from state fees.",
  },
  fees: {
    stateFee: 18,
    countyFeeRange: "$10–$25",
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
      "A parent of a spouse",
      "A legal guardian or conservator",
      "An authorized attorney",
      "A person with a court order",
    ],
    acceptableIdUrl: "https://www.cdph.ca.gov/Programs/CHSI/Pages/Vital-Records.aspx",
    notes: "A notarized sworn statement may be required for third-party requests.",
  },
  feeWaivers: [
    {
      eligibility: "People experiencing homelessness",
      howToClaim: "Submit an affidavit signed by a homeless services provider certifying the applicant's homeless status.",
      citation: "California Health & Safety Code § 103526.5",
    },
    {
      eligibility: "Domestic violence victims needing records for protective orders or safety planning",
      howToClaim: "Provide documentation from a domestic violence shelter, agency, or law enforcement. Contact CDPH at (916) 445-2684 to request the waiver.",
    },
    {
      eligibility: "Youth currently or formerly in foster care",
      howToClaim: "Request through the county child welfare agency or social worker.",
      citation: "California Health & Safety Code § 103526.7",
    },
  ],
  applicationFormUrl: "https://www.cdph.ca.gov/CDPH%20Document%20Library/ControlledForms/VS111.pdf",
  specialNotes: [
    "Confidential marriage certificates are available only to the spouses named on the certificate.",
    "California issues both authorized and informational copies. An authorized (certified) copy can be used for legal purposes; an informational copy cannot.",
  ],
  noIdWorkaround: "Contact CDPH at (916) 445-2684 to discuss alternative verification options if you do not have a government-issued photo ID.",
  lastVerified: "2025-03-01",
};
