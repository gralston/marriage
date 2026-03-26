import { StateMarriageRecords } from "@/types";

export const FL: StateMarriageRecords = {
  stateCode: "FL",
  stateName: "Florida",
  recordStructure: "mixed",
  stateOffice: {
    name: "Florida Department of Health — Bureau of Vital Statistics",
    address: "PO Box 210, Jacksonville, FL 32231-0042",
    phone: "(904) 359-6900",
    website: "https://www.floridahealth.gov/certificates/certificates/marriage/index.html",
    hours: "Monday–Friday 8:00 AM – 5:00 PM ET",
    recordsFrom: 1927,
    notes: "State office has records from June 6, 1927. For earlier records, contact the circuit court clerk in the county where the marriage license was issued.",
  },
  stateRequestMethods: {
    online: {
      url: "https://www.vitalchek.com/v/vital-records/florida",
      provider: "vitalchek",
      fee: 5,
      additionalFee: 13.75,
      notes: "VitalChek is the authorized online vendor for Florida vital records.",
    },
    mail: {
      address: "Bureau of Vital Statistics, PO Box 210, Jacksonville, FL 32231-0042",
      processingTime: "2–4 weeks",
      fee: 5,
      notes: "Include a photocopy of your ID and a check or money order payable to Bureau of Vital Statistics.",
    },
    inPerson: {
      locations: "Florida DOH, 1217 N Pearl St, Jacksonville, FL 32202",
      processingTime: "Same day",
      fee: 5,
    },
  },
  countyInfo: {
    officeTitle: "Clerk of the Circuit Court",
    directoryUrl: "https://www.flclerks.com/page/FindaClerk",
    notes: "Marriage certificates are also available from the Clerk of the Circuit Court in the county where the marriage license was issued. County clerks may have lower fees than the state.",
  },
  fees: {
    stateFee: 5,
    countyFeeRange: "$2–$10",
    paymentMethods: ["credit card", "check", "money order", "cash (in-person only)"],
  },
  requirements: {
    primaryId: [
      "Valid Florida driver's license or state ID",
      "US passport",
      "Military ID",
    ],
    eligibleRequestors: [
      "Either spouse named on the certificate",
      "A parent, child, or sibling of a spouse",
      "A legal guardian",
      "An attorney representing one of the parties",
    ],
    acceptableIdUrl: "https://www.floridahealth.gov/certificates/certificates/marriage/index.html",
  },
  feeWaivers: [
    {
      eligibility: "Unaccompanied homeless youth (age 16+)",
      howToClaim: "Fee waived for unaccompanied homeless youth certified under the McKinney-Vento Act by a school district liaison.",
      citation: "Florida Statute § 382.0255",
    },
    {
      eligibility: "Former foster care youth",
      howToClaim: "Fee waived for young adults who are, or were at age 18, in the custody of the Department of Children and Families.",
      citation: "Florida Statute § 382.0255",
    },
    {
      eligibility: "Veterans (for VA purposes)",
      howToClaim: "Records for Veterans Administration purposes are provided at no charge.",
    },
    {
      eligibility: "Inmates (re-entry)",
      howToClaim: "Fee waived for inmates acquiring identification documents before release from a state correctional facility.",
      citation: "Florida Statute § 382.0255",
    },
  ],
  specialNotes: [
    "Florida marriage certificates are among the most affordable in the nation at $5 for a state copy.",
    "Florida has a 3-day waiting period for marriage licenses unless both parties complete a 4-hour premarital course.",
  ],
  noIdWorkaround: "Contact the Bureau of Vital Statistics at (904) 359-6900 to discuss alternative options if you do not have a valid photo ID.",
  lastVerified: "2025-03-01",
};
