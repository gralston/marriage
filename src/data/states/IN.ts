import { StateMarriageRecords } from "@/types";

export const IN: StateMarriageRecords = {
  stateCode: "IN",
  stateName: "Indiana",
  recordStructure: "mixed",
  stateOffice: {
    name: "Indiana State Department of Health — Vital Records",
    address: "PO Box 7125, Indianapolis, IN 46206-7125",
    phone: "(317) 233-2700",
    website: "https://www.in.gov/health/vital-records/",
    hours: "Monday–Friday 8:00 AM – 4:30 PM ET",
    recordsFrom: 1958,
  },
  stateRequestMethods: {
    online: { url: "https://www.vitalchek.com/v/vital-records/indiana", provider: "vitalchek", fee: 10, additionalFee: 13.75 },
    mail: { address: "Vital Records, PO Box 7125, Indianapolis, IN 46206-7125", processingTime: "4–6 weeks", fee: 10 },
    inPerson: { locations: "Vital Records, 2 N Meridian St, Indianapolis, IN 46204", processingTime: "Same day", fee: 10 },
  },
  countyInfo: { officeTitle: "County Clerk", notes: "Marriage certificates can also be obtained from the County Clerk where the license was issued." },
  fees: { stateFee: 10, countyFeeRange: "$4–$10", paymentMethods: ["credit card", "check", "money order"] },
  requirements: { primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"], eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"] },
  feeWaivers: [
    {
      eligibility: "Domestic violence victims needing records for protective order proceedings",
      howToClaim: "Filing fees and related record fees may be waived for petitioners in protective order cases. Contact the County Clerk.",
      citation: "Ind. Code § 34-26-5-10",
    },
    {
      eligibility: "Indigent individuals",
      howToClaim: "Submit a verified petition of indigency to the court. The court may waive record fees for qualifying individuals.",
    },
  ],
  noIdWorkaround: "Contact Vital Records at (317) 233-2700 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
