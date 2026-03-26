import { StateMarriageRecords } from "@/types";

export const KS: StateMarriageRecords = {
  stateCode: "KS",
  stateName: "Kansas",
  recordStructure: "mixed",
  stateOffice: {
    name: "Kansas Department of Health and Environment — Vital Statistics",
    address: "1000 SW Jackson St, Suite 120, Topeka, KS 66612-2221",
    phone: "(785) 296-1400",
    website: "https://www.kdhe.ks.gov/149/Vital-Statistics",
    hours: "Monday–Friday 8:00 AM – 5:00 PM CT",
    recordsFrom: 1913,
  },
  stateRequestMethods: {
    online: { url: "https://www.vitalchek.com/v/vital-records/kansas", provider: "vitalchek", fee: 15, additionalFee: 13.75 },
    mail: { address: "Vital Statistics, 1000 SW Jackson St, Suite 120, Topeka, KS 66612-2221", processingTime: "4–6 weeks", fee: 15 },
    inPerson: { locations: "Vital Statistics, 1000 SW Jackson St, Suite 120, Topeka, KS 66612", processingTime: "Same day", fee: 15 },
  },
  countyInfo: { officeTitle: "District Court Clerk", notes: "Marriage certificates can also be obtained from the District Court Clerk in the county where the license was issued." },
  fees: { stateFee: 15, countyFeeRange: "$5–$14", paymentMethods: ["credit card", "check", "money order"] },
  requirements: { primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"], eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"] },
  feeWaivers: [
    {
      eligibility: "Domestic violence victims needing records for protection order proceedings",
      howToClaim: "Filing fees and costs are waived for petitioners seeking protection from abuse orders. Contact the District Court Clerk or Vital Statistics at (785) 296-1400.",
      citation: "K.S.A. § 60-3104",
    },
  ],
  noIdWorkaround: "Contact Vital Statistics at (785) 296-1400 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
