import { StateMarriageRecords } from "@/types";

export const UT: StateMarriageRecords = {
  stateCode: "UT",
  stateName: "Utah",
  recordStructure: "mixed",
  stateOffice: {
    name: "Utah Department of Health and Human Services — Vital Records",
    address: "PO Box 141012, Salt Lake City, UT 84114-1012",
    phone: "(801) 538-6105",
    website: "https://vitalrecords.utah.gov/",
    hours: "Monday–Friday 8:00 AM – 5:00 PM MT",
    recordsFrom: 1978,
  },
  stateRequestMethods: {
    online: { url: "https://www.vitalchek.com/v/vital-records/utah", provider: "vitalchek", fee: 18, additionalFee: 13.75 },
    mail: { address: "Vital Records, PO Box 141012, Salt Lake City, UT 84114-1012", processingTime: "4–6 weeks", fee: 18 },
    inPerson: { locations: "Vital Records, 288 N 1460 W, Salt Lake City, UT 84116", processingTime: "Same day", fee: 18 },
  },
  countyInfo: { officeTitle: "County Clerk", notes: "Marriage certificates can also be obtained from the County Clerk in the county where the license was issued." },
  fees: { stateFee: 18, countyFeeRange: "$5–$15", paymentMethods: ["credit card", "check", "money order"] },
  requirements: { primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"], eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"] },
  feeWaivers: [
    {
      eligibility: "Domestic violence victims needing records for protective order proceedings",
      howToClaim: "Filing fees and costs are waived for petitioners seeking cohabitant abuse protective orders. Contact the County Clerk or Vital Records at (801) 538-6105.",
      citation: "Utah Code § 78B-7-201",
    },
  ],
  noIdWorkaround: "Contact Vital Records at (801) 538-6105 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
