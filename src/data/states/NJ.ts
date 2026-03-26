import { StateMarriageRecords } from "@/types";

export const NJ: StateMarriageRecords = {
  stateCode: "NJ",
  stateName: "New Jersey",
  recordStructure: "mixed",
  stateOffice: {
    name: "New Jersey Department of Health — Vital Statistics",
    address: "PO Box 370, Trenton, NJ 08625-0370",
    phone: "(609) 292-4087",
    website: "https://www.nj.gov/health/vital/order-vital/",
    hours: "Monday–Friday 8:30 AM – 4:30 PM ET",
    recordsFrom: 1848,
  },
  stateRequestMethods: {
    online: { url: "https://www.vitalchek.com/v/vital-records/new-jersey", provider: "vitalchek", fee: 25, additionalFee: 13.75 },
    mail: { address: "Vital Statistics, PO Box 370, Trenton, NJ 08625-0370", processingTime: "6–8 weeks", fee: 25 },
    inPerson: { locations: "Vital Statistics, 140 E Front St, Trenton, NJ 08625", processingTime: "Same day", fee: 25 },
  },
  countyInfo: { officeTitle: "Municipal Registrar / County Clerk", notes: "Marriage certificates can also be obtained from the local registrar in the municipality where the marriage took place, or the County Clerk." },
  fees: { stateFee: 25, countyFeeRange: "$10–$25", paymentMethods: ["credit card", "check", "money order"] },
  requirements: { primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"], eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"] },
  feeWaivers: [
    {
      eligibility: "Domestic violence victims needing records for restraining order proceedings",
      howToClaim: "Fees may be waived when the record is needed in connection with a domestic violence restraining order. Contact the local registrar or Vital Statistics at (609) 292-4087.",
      citation: "N.J.S.A. § 2C:25-29",
    },
    {
      eligibility: "Indigent individuals",
      howToClaim: "Submit proof of financial hardship or public assistance enrollment. The registrar may waive the fee at their discretion.",
    },
  ],
  noIdWorkaround: "Contact Vital Statistics at (609) 292-4087 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
