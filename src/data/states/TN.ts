import { StateMarriageRecords } from "@/types";

export const TN: StateMarriageRecords = {
  stateCode: "TN",
  stateName: "Tennessee",
  recordStructure: "mixed",
  stateOffice: {
    name: "Tennessee Department of Health — Vital Records",
    address: "Andrew Johnson Tower, 1st Floor, 710 James Robertson Pkwy, Nashville, TN 37243",
    phone: "(615) 741-1763",
    website: "https://www.tn.gov/health/health-program-areas/vital-records.html",
    hours: "Monday–Friday 8:00 AM – 4:30 PM CT",
    recordsFrom: 1945,
  },
  stateRequestMethods: {
    online: { url: "https://www.vitalchek.com/v/vital-records/tennessee", provider: "vitalchek", fee: 15, additionalFee: 13.75 },
    mail: { address: "Vital Records, Andrew Johnson Tower, 1st Floor, 710 James Robertson Pkwy, Nashville, TN 37243", processingTime: "4–6 weeks", fee: 15 },
    inPerson: { locations: "Vital Records, 710 James Robertson Pkwy, 1st Floor, Nashville, TN 37243", processingTime: "Same day", fee: 15 },
  },
  countyInfo: { officeTitle: "County Clerk", notes: "Marriage certificates can also be obtained from the County Clerk in the county where the license was issued." },
  fees: { stateFee: 15, countyFeeRange: "$5–$15", paymentMethods: ["credit card", "check", "money order"] },
  requirements: { primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"], eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"] },
  feeWaivers: [
    {
      eligibility: "Domestic violence victims needing records for orders of protection",
      howToClaim: "Filing fees and related costs are waived for petitioners seeking orders of protection. Contact the County Clerk or Vital Records at (615) 741-1763.",
      citation: "Tenn. Code Ann. § 36-3-617",
    },
  ],
  noIdWorkaround: "Contact Vital Records at (615) 741-1763 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
