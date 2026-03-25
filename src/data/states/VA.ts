import { StateMarriageRecords } from "@/types";

export const VA: StateMarriageRecords = {
  stateCode: "VA",
  stateName: "Virginia",
  recordStructure: "mixed",
  stateOffice: {
    name: "Virginia Department of Health — Division of Vital Records",
    address: "PO Box 1000, Richmond, VA 23218-1000",
    phone: "(804) 662-6200",
    website: "https://www.vdh.virginia.gov/vital-records/",
    hours: "Monday–Friday 8:00 AM – 4:30 PM ET",
    recordsFrom: 1853,
  },
  stateRequestMethods: {
    online: { url: "https://www.vitalchek.com/v/vital-records/virginia", provider: "vitalchek", fee: 12, additionalFee: 13.75 },
    mail: { address: "Division of Vital Records, PO Box 1000, Richmond, VA 23218-1000", processingTime: "4–8 weeks", fee: 12 },
    inPerson: { locations: "Division of Vital Records, 2001 Maywill St, Suite 101, Richmond, VA 23230", processingTime: "Same day", fee: 12 },
  },
  countyInfo: { officeTitle: "Circuit Court Clerk", notes: "Marriage certificates can also be obtained from the Circuit Court Clerk in the city or county where the license was issued." },
  fees: { stateFee: 12, countyFeeRange: "$2–$12", paymentMethods: ["credit card", "check", "money order"] },
  requirements: { primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"], eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"] },
  feeWaivers: [],
  noIdWorkaround: "Contact Vital Records at (804) 662-6200 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
