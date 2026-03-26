import { StateMarriageRecords } from "@/types";

export const GA: StateMarriageRecords = {
  stateCode: "GA",
  stateName: "Georgia",
  recordStructure: "mixed",
  stateOffice: {
    name: "Georgia Department of Public Health — Vital Records",
    address: "2600 Skyland Dr NE, Atlanta, GA 30319",
    phone: "(404) 679-4702",
    website: "https://dph.georgia.gov/vital-records",
    hours: "Monday–Friday 8:00 AM – 4:30 PM ET",
    recordsFrom: 1952,
  },
  stateRequestMethods: {
    online: {
      url: "https://www.vitalchek.com/v/vital-records/georgia",
      provider: "vitalchek",
      fee: 10,
      additionalFee: 13.75,
    },
    mail: {
      address: "Vital Records, 2600 Skyland Dr NE, Atlanta, GA 30319",
      processingTime: "4–6 weeks",
      fee: 10,
    },
    inPerson: {
      locations: "Vital Records, 2600 Skyland Dr NE, Atlanta, GA 30319",
      processingTime: "Same day",
      fee: 10,
    },
  },
  countyInfo: {
    officeTitle: "Probate Court",
    notes: "Marriage licenses in Georgia are issued by the Probate Court in each county. Certified copies can be obtained from the county Probate Court or from the state.",
  },
  fees: {
    stateFee: 10,
    countyFeeRange: "$5–$10",
    paymentMethods: ["credit card", "check", "money order"],
  },
  requirements: {
    primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"],
    eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"],
  },
  feeWaivers: [
    {
      eligibility: "Victims of family violence needing records for protective orders",
      howToClaim: "Fees may be waived when the record is needed in connection with a Temporary Protective Order (TPO) proceeding. Contact the Probate Court or Vital Records at (404) 679-4702.",
      citation: "O.C.G.A. § 19-13-3",
    },
  ],
  noIdWorkaround: "Contact Vital Records at (404) 679-4702 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
