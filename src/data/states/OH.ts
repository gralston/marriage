import { StateMarriageRecords } from "@/types";

export const OH: StateMarriageRecords = {
  stateCode: "OH",
  stateName: "Ohio",
  recordStructure: "mixed",
  stateOffice: {
    name: "Ohio Department of Health — Vital Statistics",
    address: "PO Box 15098, Columbus, OH 43215-0098",
    phone: "(614) 466-2531",
    website: "https://odh.ohio.gov/know-our-programs/vital-statistics/vital-statistics",
    hours: "Monday–Friday 8:00 AM – 5:00 PM ET",
    recordsFrom: 1949,
  },
  stateRequestMethods: {
    online: { url: "https://www.vitalchek.com/v/vital-records/ohio", provider: "vitalchek", fee: 7, additionalFee: 13.75 },
    mail: { address: "Vital Statistics, PO Box 15098, Columbus, OH 43215-0098", processingTime: "4–8 weeks", fee: 7 },
    inPerson: { locations: "Vital Statistics, 225 Neilston St, Columbus, OH 43215", processingTime: "Same day", fee: 7 },
  },
  countyInfo: { officeTitle: "Probate Court", notes: "Marriage certificates can also be obtained from the Probate Court in the county where the license was issued." },
  fees: { stateFee: 7, countyFeeRange: "$5–$10", paymentMethods: ["credit card", "check", "money order"] },
  requirements: { primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"], eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"] },
  feeWaivers: [
    {
      eligibility: "Indigent individuals filing for court purposes",
      howToClaim: "File an affidavit of indigency with the Probate Court. The court may waive the fee for certified copies needed for legal proceedings.",
    },
  ],
  noIdWorkaround: "Contact Vital Statistics at (614) 466-2531 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
