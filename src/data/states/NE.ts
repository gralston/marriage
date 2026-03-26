import { StateMarriageRecords } from "@/types";

export const NE: StateMarriageRecords = {
  stateCode: "NE",
  stateName: "Nebraska",
  recordStructure: "mixed",
  stateOffice: {
    name: "Nebraska Department of Health and Human Services — Vital Records",
    address: "PO Box 95065, Lincoln, NE 68509-5065",
    phone: "(402) 471-2871",
    website: "https://dhhs.ne.gov/Pages/Vital-Records.aspx",
    hours: "Monday–Friday 8:00 AM – 5:00 PM CT",
    recordsFrom: 1909,
  },
  stateRequestMethods: {
    online: { url: "https://www.vitalchek.com/v/vital-records/nebraska", provider: "vitalchek", fee: 16, additionalFee: 13.75 },
    mail: { address: "Vital Records, PO Box 95065, Lincoln, NE 68509-5065", processingTime: "4–6 weeks", fee: 16 },
    inPerson: { locations: "Vital Records, 301 Centennial Mall S, Lincoln, NE 68508", processingTime: "Same day", fee: 16 },
  },
  countyInfo: { officeTitle: "County Clerk", notes: "Marriage certificates can also be obtained from the County Clerk in the county where the license was issued." },
  fees: { stateFee: 16, countyFeeRange: "$5–$15", paymentMethods: ["credit card", "check", "money order"] },
  requirements: { primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"], eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"] },
  feeWaivers: [
    {
      eligibility: "Domestic violence victims needing records for protection order proceedings",
      howToClaim: "Filing fees and costs are waived for petitioners seeking domestic abuse protection orders. Contact the County Clerk or Vital Records at (402) 471-2871.",
      citation: "Neb. Rev. Stat. § 42-924.02",
    },
  ],
  noIdWorkaround: "Contact Vital Records at (402) 471-2871 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
