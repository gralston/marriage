import { StateMarriageRecords } from "@/types";

export const WV: StateMarriageRecords = {
  stateCode: "WV",
  stateName: "West Virginia",
  recordStructure: "mixed",
  stateOffice: {
    name: "West Virginia Vital Registration Office",
    address: "350 Capitol St, Room 165, Charleston, WV 25301-3701",
    phone: "(304) 558-2931",
    website: "https://dhhr.wv.gov/vitalreg/Pages/default.aspx",
    hours: "Monday–Friday 8:30 AM – 5:00 PM ET",
    recordsFrom: 1921,
  },
  stateRequestMethods: {
    online: { url: "https://www.vitalchek.com/v/vital-records/west-virginia", provider: "vitalchek", fee: 12, additionalFee: 13.75 },
    mail: { address: "Vital Registration Office, 350 Capitol St, Room 165, Charleston, WV 25301-3701", processingTime: "4–6 weeks", fee: 12 },
    inPerson: { locations: "Vital Registration Office, 350 Capitol St, Room 165, Charleston, WV 25301", processingTime: "Same day", fee: 12 },
  },
  countyInfo: { officeTitle: "County Clerk", notes: "Marriage certificates can also be obtained from the County Clerk in the county where the license was issued." },
  fees: { stateFee: 12, countyFeeRange: "$5–$10", paymentMethods: ["credit card", "check", "money order"] },
  requirements: { primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"], eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"] },
  feeWaivers: [
    {
      eligibility: "Domestic violence victims needing records for protective order proceedings",
      howToClaim: "Filing fees and costs are waived for petitioners seeking domestic violence protective orders. Contact the County Clerk or the Vital Registration Office at (304) 558-2931.",
      citation: "W. Va. Code § 48-27-206",
    },
  ],
  noIdWorkaround: "Contact the Vital Registration Office at (304) 558-2931 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
