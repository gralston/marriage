import { StateMarriageRecords } from "@/types";

export const MN: StateMarriageRecords = {
  stateCode: "MN",
  stateName: "Minnesota",
  recordStructure: "mixed",
  stateOffice: {
    name: "Minnesota Department of Health — Vital Records",
    address: "PO Box 64882, St. Paul, MN 55164-0882",
    phone: "(651) 201-5970",
    website: "https://www.health.state.mn.us/people/vitalrecords/index.html",
    hours: "Monday–Friday 8:00 AM – 4:00 PM CT",
    recordsFrom: 1958,
  },
  stateRequestMethods: {
    online: { url: "https://www.vitalchek.com/v/vital-records/minnesota", provider: "vitalchek", fee: 9, additionalFee: 13.75 },
    mail: { address: "Vital Records, PO Box 64882, St. Paul, MN 55164-0882", processingTime: "3–5 weeks", fee: 9 },
    inPerson: { locations: "Vital Records, 85 E 7th Place, Suite 220, St. Paul, MN 55101", processingTime: "Same day", fee: 9 },
  },
  countyInfo: { officeTitle: "County Recorder", notes: "Marriage certificates can also be obtained from the County Recorder or Court Administrator in the county where the license was issued." },
  fees: { stateFee: 9, countyFeeRange: "$5–$10", paymentMethods: ["credit card", "check", "money order"] },
  requirements: { primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"], eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"] },
  feeWaivers: [
    {
      eligibility: "Domestic violence victims needing records for orders for protection",
      howToClaim: "Fees are waived for petitioners seeking an Order for Protection. Contact the County Recorder or Vital Records at (651) 201-5970.",
      citation: "Minn. Stat. § 518B.01, subd. 3a",
    },
    {
      eligibility: "Indigent individuals who cannot afford the fee",
      howToClaim: "File an application to proceed in forma pauperis. The court may waive record fees for qualifying individuals.",
    },
  ],
  noIdWorkaround: "Contact Vital Records at (651) 201-5970 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
