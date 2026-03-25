import { StateMarriageRecords } from "@/types";

export const SC: StateMarriageRecords = {
  stateCode: "SC",
  stateName: "South Carolina",
  recordStructure: "mixed",
  stateOffice: {
    name: "South Carolina DHEC — Vital Records",
    address: "2600 Bull St, Columbia, SC 29201",
    phone: "(803) 898-3630",
    website: "https://scdhec.gov/vital-records",
    hours: "Monday–Friday 8:30 AM – 5:00 PM ET",
    recordsFrom: 1950,
  },
  stateRequestMethods: {
    online: { url: "https://www.vitalchek.com/v/vital-records/south-carolina", provider: "vitalchek", fee: 12, additionalFee: 13.75 },
    mail: { address: "Vital Records, 2600 Bull St, Columbia, SC 29201", processingTime: "4–6 weeks", fee: 12 },
    inPerson: { locations: "Vital Records, 2600 Bull St, Columbia, SC 29201", processingTime: "Same day", fee: 12 },
  },
  countyInfo: { officeTitle: "Probate Court", notes: "Marriage certificates can also be obtained from the Probate Court in the county where the license was issued." },
  fees: { stateFee: 12, countyFeeRange: "$5–$10", paymentMethods: ["credit card", "check", "money order"] },
  requirements: { primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"], eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"] },
  feeWaivers: [],
  noIdWorkaround: "Contact Vital Records at (803) 898-3630 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
