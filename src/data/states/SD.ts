import { StateMarriageRecords } from "@/types";

export const SD: StateMarriageRecords = {
  stateCode: "SD",
  stateName: "South Dakota",
  recordStructure: "mixed",
  stateOffice: {
    name: "South Dakota Department of Health — Vital Records",
    address: "207 E Missouri Ave, Suite 1-A, Pierre, SD 57501",
    phone: "(605) 773-4961",
    website: "https://doh.sd.gov/records/",
    hours: "Monday–Friday 8:00 AM – 5:00 PM CT",
    recordsFrom: 1905,
  },
  stateRequestMethods: {
    online: { url: "https://www.vitalchek.com/v/vital-records/south-dakota", provider: "vitalchek", fee: 15, additionalFee: 13.75 },
    mail: { address: "Vital Records, 207 E Missouri Ave, Suite 1-A, Pierre, SD 57501", processingTime: "3–5 weeks", fee: 15 },
    inPerson: { locations: "Vital Records, 207 E Missouri Ave, Pierre, SD 57501", processingTime: "Same day", fee: 15 },
  },
  countyInfo: { officeTitle: "Register of Deeds", notes: "Marriage certificates can also be obtained from the Register of Deeds in the county where the license was issued." },
  fees: { stateFee: 15, countyFeeRange: "$5–$15", paymentMethods: ["credit card", "check", "money order"] },
  requirements: { primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"], eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"] },
  feeWaivers: [
    {
      eligibility: "Domestic violence victims needing records for protection order proceedings",
      howToClaim: "Filing fees may be waived for petitioners seeking domestic abuse protection orders. Contact the Register of Deeds or Vital Records at (605) 773-4961.",
      citation: "SDCL § 25-10-3",
    },
  ],
  noIdWorkaround: "Contact Vital Records at (605) 773-4961 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
