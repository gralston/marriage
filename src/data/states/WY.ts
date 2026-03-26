import { StateMarriageRecords } from "@/types";

export const WY: StateMarriageRecords = {
  stateCode: "WY",
  stateName: "Wyoming",
  recordStructure: "mixed",
  stateOffice: {
    name: "Wyoming Department of Health — Vital Statistics Services",
    address: "2300 Capitol Ave, Hathaway Bldg, Cheyenne, WY 82002",
    phone: "(307) 777-7591",
    website: "https://health.wyo.gov/admin/vitalstatistics/",
    hours: "Monday–Friday 8:00 AM – 5:00 PM MT",
    recordsFrom: 1941,
  },
  stateRequestMethods: {
    online: { url: "https://www.vitalchek.com/v/vital-records/wyoming", provider: "vitalchek", fee: 13, additionalFee: 13.75 },
    mail: { address: "Vital Statistics Services, 2300 Capitol Ave, Hathaway Bldg, Cheyenne, WY 82002", processingTime: "4–6 weeks", fee: 13 },
    inPerson: { locations: "Vital Statistics Services, 2300 Capitol Ave, Cheyenne, WY 82002", processingTime: "Same day", fee: 13 },
  },
  countyInfo: { officeTitle: "County Clerk", notes: "Marriage certificates can also be obtained from the County Clerk in the county where the license was issued." },
  fees: { stateFee: 13, countyFeeRange: "$5–$10", paymentMethods: ["credit card", "check", "money order"] },
  requirements: { primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"], eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"] },
  feeWaivers: [
    {
      eligibility: "Domestic violence victims needing records for order of protection proceedings",
      howToClaim: "Filing fees are waived for petitioners seeking orders of protection. Contact the County Clerk or Vital Statistics at (307) 777-7591.",
      citation: "Wyo. Stat. § 35-21-105",
    },
  ],
  noIdWorkaround: "Contact Vital Statistics at (307) 777-7591 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
