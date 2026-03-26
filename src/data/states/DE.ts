import { StateMarriageRecords } from "@/types";

export const DE: StateMarriageRecords = {
  stateCode: "DE",
  stateName: "Delaware",
  recordStructure: "state",
  stateOffice: {
    name: "Delaware Division of Public Health — Vital Statistics",
    address: "417 Federal St, Dover, DE 19901",
    phone: "(302) 744-4549",
    website: "https://dhss.delaware.gov/dhss/dph/ss/vitalstats.html",
    hours: "Monday–Friday 8:00 AM – 4:30 PM ET",
    recordsFrom: 1847,
  },
  stateRequestMethods: {
    online: {
      url: "https://www.vitalchek.com/v/vital-records/delaware",
      provider: "vitalchek",
      fee: 25,
      additionalFee: 13.75,
    },
    mail: {
      address: "Office of Vital Statistics, 417 Federal St, Dover, DE 19901",
      processingTime: "4–6 weeks",
      fee: 25,
    },
    inPerson: {
      locations: "Office of Vital Statistics, 417 Federal St, Dover, DE 19901",
      processingTime: "Same day",
      fee: 25,
    },
  },
  countyInfo: {
    officeTitle: "Clerk of the Peace",
    notes: "Marriage licenses are issued by the Clerk of the Peace, but certified copies come from the state Office of Vital Statistics.",
  },
  fees: {
    stateFee: 25,
    paymentMethods: ["credit card", "check", "money order"],
  },
  requirements: {
    primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"],
    eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"],
  },
  feeWaivers: [
    {
      eligibility: "Domestic violence victims needing records for protection from abuse proceedings",
      howToClaim: "Filing fees and related costs are waived for petitioners seeking Protection from Abuse orders. Contact the Clerk of the Peace or Vital Statistics at (302) 744-4549.",
      citation: "10 Del. C. § 1045",
    },
  ],
  noIdWorkaround: "Contact Vital Statistics at (302) 744-4549 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
