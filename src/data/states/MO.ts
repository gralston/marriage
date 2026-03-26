import { StateMarriageRecords } from "@/types";

export const MO: StateMarriageRecords = {
  stateCode: "MO",
  stateName: "Missouri",
  recordStructure: "mixed",
  stateOffice: {
    name: "Missouri Department of Health and Senior Services — Vital Records",
    address: "PO Box 570, Jefferson City, MO 65102-0570",
    phone: "(573) 751-6387",
    website: "https://health.mo.gov/data/vitalrecords/",
    hours: "Monday–Friday 8:00 AM – 5:00 PM CT",
    recordsFrom: 1948,
  },
  stateRequestMethods: {
    online: { url: "https://www.vitalchek.com/v/vital-records/missouri", provider: "vitalchek", fee: 15, additionalFee: 13.75 },
    mail: { address: "Vital Records, PO Box 570, Jefferson City, MO 65102-0570", processingTime: "4–8 weeks", fee: 15 },
    inPerson: { locations: "Vital Records, 930 Wildwood Dr, Jefferson City, MO 65109", processingTime: "Same day", fee: 15 },
  },
  countyInfo: { officeTitle: "Recorder of Deeds", notes: "Marriage certificates can also be obtained from the Recorder of Deeds in the county where the license was issued. In St. Louis City, contact the Recorder of Deeds directly." },
  fees: { stateFee: 15, countyFeeRange: "$5–$15", paymentMethods: ["credit card", "check", "money order"] },
  requirements: { primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"], eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"] },
  feeWaivers: [
    {
      eligibility: "Domestic violence victims needing records for adult abuse orders of protection",
      howToClaim: "Fees are waived for petitioners filing for full orders of protection under the Adult Abuse Act. Contact the Recorder of Deeds or Vital Records at (573) 751-6387.",
      citation: "Mo. Rev. Stat. § 455.073",
    },
  ],
  noIdWorkaround: "Contact Vital Records at (573) 751-6387 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
