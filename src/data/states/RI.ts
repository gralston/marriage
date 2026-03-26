import { StateMarriageRecords } from "@/types";

export const RI: StateMarriageRecords = {
  stateCode: "RI",
  stateName: "Rhode Island",
  recordStructure: "mixed",
  stateOffice: {
    name: "Rhode Island Department of Health — Vital Records",
    address: "3 Capitol Hill, Room 101, Providence, RI 02908",
    phone: "(401) 222-2811",
    website: "https://health.ri.gov/records/",
    hours: "Monday–Friday 8:30 AM – 4:00 PM ET",
    recordsFrom: 1853,
  },
  stateRequestMethods: {
    online: { url: "https://www.vitalchek.com/v/vital-records/rhode-island", provider: "vitalchek", fee: 20, additionalFee: 13.75 },
    mail: { address: "Vital Records, 3 Capitol Hill, Room 101, Providence, RI 02908", processingTime: "4–6 weeks", fee: 20 },
    inPerson: { locations: "Vital Records, 3 Capitol Hill, Room 101, Providence, RI 02908", processingTime: "Same day", fee: 20 },
  },
  countyInfo: { officeTitle: "Town Clerk", notes: "Marriage certificates can also be obtained from the Town Clerk where the marriage took place." },
  fees: { stateFee: 20, countyFeeRange: "$15–$20", paymentMethods: ["credit card", "check", "money order"] },
  requirements: { primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"], eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"] },
  feeWaivers: [
    {
      eligibility: "Domestic violence victims needing records for protective order proceedings",
      howToClaim: "Filing fees are waived for petitioners seeking domestic violence restraining orders. Contact the Town Clerk or Vital Records at (401) 222-2811.",
      citation: "R.I. Gen. Laws § 15-15-3",
    },
  ],
  noIdWorkaround: "Contact Vital Records at (401) 222-2811 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
