import { StateMarriageRecords } from "@/types";

export const LA: StateMarriageRecords = {
  stateCode: "LA",
  stateName: "Louisiana",
  recordStructure: "mixed",
  stateOffice: {
    name: "Louisiana Vital Records Registry",
    address: "PO Box 60630, New Orleans, LA 70160",
    phone: "(504) 593-5100",
    website: "https://ldh.la.gov/page/vital-records-homepage",
    hours: "Monday–Friday 8:00 AM – 4:00 PM CT",
    recordsFrom: 1957,
  },
  stateRequestMethods: {
    online: { url: "https://www.vitalchek.com/v/vital-records/louisiana", provider: "vitalchek", fee: 9, additionalFee: 13.75 },
    mail: { address: "Vital Records Registry, PO Box 60630, New Orleans, LA 70160", processingTime: "4–8 weeks", fee: 9 },
    inPerson: { locations: "Vital Records, 1450 Poydras St, Suite 400, New Orleans, LA 70112", processingTime: "Same day", fee: 9 },
  },
  countyInfo: { officeTitle: "Clerk of Court", notes: "Louisiana uses parishes instead of counties. Marriage certificates can be obtained from the Clerk of Court in the parish where the license was issued." },
  fees: { stateFee: 9, countyFeeRange: "$5–$15", paymentMethods: ["credit card", "check", "money order"] },
  requirements: { primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"], eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"] },
  feeWaivers: [
    {
      eligibility: "Domestic violence victims needing records for protective order proceedings",
      howToClaim: "Filing fees and costs are waived for petitioners seeking protective orders under the Protection from Family Violence Act. Contact the Clerk of Court in the parish.",
      citation: "La. R.S. § 46:2136.1",
    },
  ],
  specialNotes: ["Louisiana uses parishes instead of counties. Contact the Clerk of Court in the parish where the marriage took place.", "Louisiana offers 'covenant marriage' which has different legal requirements for dissolution."],
  noIdWorkaround: "Contact the Vital Records Registry at (504) 593-5100 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
