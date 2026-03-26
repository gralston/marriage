import { StateMarriageRecords } from "@/types";

export const TX: StateMarriageRecords = {
  stateCode: "TX",
  stateName: "Texas",
  recordStructure: "mixed",
  stateOffice: {
    name: "Texas Department of State Health Services (DSHS)",
    address: "PO Box 12040, Austin, TX 78711-2040",
    phone: "(512) 776-7111",
    website: "https://www.dshs.texas.gov/vital-statistics",
    hours: "Monday–Friday 8:00 AM – 5:00 PM CT",
    recordsFrom: 1966,
    notes: "State office has marriage records from 1966. For earlier records, contact the county clerk where the marriage license was issued.",
  },
  stateRequestMethods: {
    online: {
      url: "https://www.vitalchek.com/v/vital-records/texas",
      provider: "vitalchek",
      fee: 20,
      additionalFee: 14.50,
      notes: "VitalChek is the authorized online vendor for Texas vital records.",
    },
    mail: {
      address: "Texas DSHS Vital Statistics, PO Box 12040, Austin, TX 78711-2040",
      processingTime: "4–8 weeks",
      fee: 20,
      notes: "Include a copy of your valid photo ID and a check or money order payable to DSHS.",
    },
    inPerson: {
      locations: "DSHS Vital Statistics Office, 1100 W 49th St, Austin, TX 78756",
      processingTime: "Same day if records available",
      fee: 20,
    },
  },
  countyInfo: {
    officeTitle: "County Clerk",
    directoryUrl: "https://www.sos.texas.gov/elections/voter/countyinfo.shtml",
    notes: "The county clerk's office in the county where the marriage license was issued is the primary source for marriage certificates. Fees and processing times vary by county.",
  },
  fees: {
    stateFee: 20,
    countyFeeRange: "$5–$20",
    paymentMethods: ["credit card", "check", "money order", "cash (in-person only)"],
  },
  requirements: {
    primaryId: [
      "Valid Texas driver's license or state ID",
      "US passport",
      "Military ID",
    ],
    eligibleRequestors: [
      "Either spouse named on the certificate",
      "A parent of a spouse",
      "A legal representative",
      "An attorney representing one of the parties",
    ],
    acceptableIdUrl: "https://www.dshs.texas.gov/vital-statistics/acceptable-identification-id",
  },
  feeWaivers: [
    {
      eligibility: "Applicants requesting a marriage certificate for voter ID purposes",
      howToClaim: "Submit a completed Election Identification Certificate application. The marriage certificate fee is waived when needed to obtain a voter ID.",
      citation: "Texas Election Code § 63.0101",
    },
    {
      eligibility: "Veterans requesting records for VA benefits",
      howToClaim: "Provide documentation of veteran status (DD-214 or VA letter). Records requested for Veterans Administration purposes are provided at no charge.",
    },
  ],
  specialNotes: [
    "Texas marriage licenses are issued by the county clerk. The marriage certificate is filed with the same office after the ceremony.",
    "Informal (common-law) marriages can be registered with the county clerk by filing a Declaration of Informal Marriage.",
  ],
  noIdWorkaround: "Contact the county clerk or DSHS at (512) 776-7111 to discuss options if you do not have a valid photo ID.",
  lastVerified: "2025-03-01",
};
