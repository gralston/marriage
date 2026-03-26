import { StateMarriageRecords } from "@/types";

export const MI: StateMarriageRecords = {
  stateCode: "MI",
  stateName: "Michigan",
  recordStructure: "mixed",
  stateOffice: {
    name: "Michigan Department of Health and Human Services — Vital Records",
    address: "PO Box 30721, Lansing, MI 48909",
    phone: "(517) 335-8666",
    website: "https://www.michigan.gov/mdhhs/keep-mi-healthy/vitalrecords",
    hours: "Monday–Friday 8:00 AM – 5:00 PM ET",
    recordsFrom: 1867,
  },
  stateRequestMethods: {
    online: { url: "https://www.vitalchek.com/v/vital-records/michigan", provider: "vitalchek", fee: 26, additionalFee: 13.75 },
    mail: { address: "Vital Records, PO Box 30721, Lansing, MI 48909", processingTime: "4–6 weeks", fee: 26 },
    inPerson: { locations: "Vital Records, 333 S Grand Ave, Lansing, MI 48933", processingTime: "Same day", fee: 26 },
  },
  countyInfo: { officeTitle: "County Clerk", notes: "Marriage certificates can also be obtained from the County Clerk in the county where the license was issued." },
  fees: { stateFee: 26, countyFeeRange: "$10–$20", paymentMethods: ["credit card", "check", "money order"] },
  requirements: { primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"], eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"] },
  feeWaivers: [
    {
      eligibility: "Indigent individuals who cannot afford the fee",
      howToClaim: "Submit an affidavit of indigency. Contact Vital Records at (517) 335-8666 to request a fee waiver based on financial hardship.",
    },
  ],
  noIdWorkaround: "Contact Vital Records at (517) 335-8666 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
