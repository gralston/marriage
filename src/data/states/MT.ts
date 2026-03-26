import { StateMarriageRecords } from "@/types";

export const MT: StateMarriageRecords = {
  stateCode: "MT",
  stateName: "Montana",
  recordStructure: "mixed",
  stateOffice: {
    name: "Montana Department of Public Health and Human Services — Vital Records",
    address: "PO Box 4210, Helena, MT 59604",
    phone: "(406) 444-4228",
    website: "https://dphhs.mt.gov/vitalrecords",
    hours: "Monday–Friday 8:00 AM – 5:00 PM MT",
    recordsFrom: 1943,
  },
  stateRequestMethods: {
    online: { url: "https://www.vitalchek.com/v/vital-records/montana", provider: "vitalchek", fee: 10, additionalFee: 13.75 },
    mail: { address: "Vital Records, PO Box 4210, Helena, MT 59604", processingTime: "4–6 weeks", fee: 10 },
    inPerson: { locations: "Vital Records, 111 N Sanders, Helena, MT 59601", processingTime: "Same day", fee: 10 },
  },
  countyInfo: { officeTitle: "Clerk of District Court", notes: "Marriage certificates can also be obtained from the Clerk of District Court in the county where the license was issued." },
  fees: { stateFee: 10, countyFeeRange: "$5–$10", paymentMethods: ["credit card", "check", "money order"] },
  requirements: { primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"], eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"] },
  feeWaivers: [
    {
      eligibility: "Domestic violence victims needing records for order of protection proceedings",
      howToClaim: "Filing fees and costs are waived for petitioners seeking orders of protection. Contact the Clerk of District Court or Vital Records at (406) 444-4228.",
      citation: "Mont. Code Ann. § 40-15-203",
    },
  ],
  noIdWorkaround: "Contact Vital Records at (406) 444-4228 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
