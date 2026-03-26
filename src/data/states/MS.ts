import { StateMarriageRecords } from "@/types";

export const MS: StateMarriageRecords = {
  stateCode: "MS",
  stateName: "Mississippi",
  recordStructure: "mixed",
  stateOffice: {
    name: "Mississippi State Department of Health — Vital Records",
    address: "PO Box 1700, Jackson, MS 39215-1700",
    phone: "(601) 576-7960",
    website: "https://msdh.ms.gov/page/30,0,109.html",
    hours: "Monday–Friday 8:00 AM – 5:00 PM CT",
    recordsFrom: 1926,
  },
  stateRequestMethods: {
    online: { url: "https://www.vitalchek.com/v/vital-records/mississippi", provider: "vitalchek", fee: 15, additionalFee: 13.75 },
    mail: { address: "Vital Records, PO Box 1700, Jackson, MS 39215-1700", processingTime: "4–8 weeks", fee: 15 },
    inPerson: { locations: "Vital Records, 222 Woodrow Wilson Dr, Jackson, MS 39216", processingTime: "Same day", fee: 15 },
  },
  countyInfo: { officeTitle: "Circuit Clerk", notes: "Marriage certificates can also be obtained from the Circuit Clerk in the county where the license was issued." },
  fees: { stateFee: 15, countyFeeRange: "$5–$10", paymentMethods: ["credit card", "check", "money order"] },
  requirements: { primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"], eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"] },
  feeWaivers: [
    {
      eligibility: "Domestic violence victims needing records for protection order proceedings",
      howToClaim: "Filing fees may be waived for petitioners seeking domestic violence protection orders. Contact the Circuit Clerk or Vital Records at (601) 576-7960.",
      citation: "Miss. Code Ann. § 93-21-11",
    },
  ],
  noIdWorkaround: "Contact Vital Records at (601) 576-7960 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
