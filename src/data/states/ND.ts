import { StateMarriageRecords } from "@/types";

export const ND: StateMarriageRecords = {
  stateCode: "ND",
  stateName: "North Dakota",
  recordStructure: "mixed",
  stateOffice: {
    name: "North Dakota Department of Health and Human Services — Vital Records",
    address: "600 E Boulevard Ave, Dept 301, Bismarck, ND 58505-0200",
    phone: "(701) 328-2360",
    website: "https://www.hhs.nd.gov/vital",
    hours: "Monday–Friday 8:00 AM – 5:00 PM CT",
    recordsFrom: 1925,
  },
  stateRequestMethods: {
    online: { url: "https://www.vitalchek.com/v/vital-records/north-dakota", provider: "vitalchek", fee: 7, additionalFee: 13.75 },
    mail: { address: "Vital Records, 600 E Boulevard Ave, Dept 301, Bismarck, ND 58505-0200", processingTime: "3–5 weeks", fee: 7 },
    inPerson: { locations: "Vital Records, 600 E Boulevard Ave, Bismarck, ND 58505", processingTime: "Same day", fee: 7 },
  },
  countyInfo: { officeTitle: "County Recorder", notes: "Marriage certificates can also be obtained from the County Recorder in the county where the license was issued." },
  fees: { stateFee: 7, countyFeeRange: "$5–$10", paymentMethods: ["credit card", "check", "money order"] },
  requirements: { primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"], eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"] },
  feeWaivers: [
    {
      eligibility: "Domestic violence victims needing records for protection order proceedings",
      howToClaim: "Filing fees and costs are waived for petitioners seeking domestic violence protection orders. Contact the County Recorder or Vital Records at (701) 328-2360.",
      citation: "N.D. Cent. Code § 14-07.1-04",
    },
  ],
  noIdWorkaround: "Contact Vital Records at (701) 328-2360 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
