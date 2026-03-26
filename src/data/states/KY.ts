import { StateMarriageRecords } from "@/types";

export const KY: StateMarriageRecords = {
  stateCode: "KY",
  stateName: "Kentucky",
  recordStructure: "mixed",
  stateOffice: {
    name: "Kentucky Cabinet for Health and Family Services — Vital Statistics",
    address: "275 E Main St, 1E-A, Frankfort, KY 40621",
    phone: "(502) 564-4212",
    website: "https://chfs.ky.gov/agencies/dph/dehp/vsb/Pages/default.aspx",
    hours: "Monday–Friday 8:00 AM – 4:30 PM ET",
    recordsFrom: 1958,
  },
  stateRequestMethods: {
    online: { url: "https://www.vitalchek.com/v/vital-records/kentucky", provider: "vitalchek", fee: 6, additionalFee: 13.75 },
    mail: { address: "Vital Statistics, 275 E Main St, 1E-A, Frankfort, KY 40621", processingTime: "4–6 weeks", fee: 6 },
    inPerson: { locations: "Vital Statistics, 275 E Main St, Frankfort, KY 40621", processingTime: "Same day", fee: 6 },
  },
  countyInfo: { officeTitle: "County Clerk", notes: "Marriage certificates can also be obtained from the County Clerk where the license was issued." },
  fees: { stateFee: 6, countyFeeRange: "$5–$6", paymentMethods: ["credit card", "check", "money order"] },
  requirements: { primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"], eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"] },
  feeWaivers: [
    {
      eligibility: "Domestic violence victims needing records for protective order proceedings",
      howToClaim: "Filing fees and related costs are waived for petitioners seeking domestic violence protective orders. Contact the County Clerk or Vital Statistics at (502) 564-4212.",
      citation: "KRS § 403.735",
    },
  ],
  noIdWorkaround: "Contact Vital Statistics at (502) 564-4212 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
