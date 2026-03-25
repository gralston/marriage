import { StateMarriageRecords } from "@/types";

export const WA: StateMarriageRecords = {
  stateCode: "WA",
  stateName: "Washington",
  recordStructure: "mixed",
  stateOffice: {
    name: "Washington State Department of Health — Center for Health Statistics",
    address: "PO Box 9709, Olympia, WA 98507-9709",
    phone: "(360) 236-4300",
    website: "https://doh.wa.gov/licenses-permits-and-certificates/vital-records",
    hours: "Monday–Friday 8:00 AM – 5:00 PM PT",
    recordsFrom: 1968,
  },
  stateRequestMethods: {
    online: { url: "https://www.vitalchek.com/v/vital-records/washington", provider: "vitalchek", fee: 25, additionalFee: 13.75 },
    mail: { address: "Center for Health Statistics, PO Box 9709, Olympia, WA 98507-9709", processingTime: "4–6 weeks", fee: 25 },
    inPerson: { locations: "Center for Health Statistics, 101 Israel Rd SE, Tumwater, WA 98501", processingTime: "Same day", fee: 25 },
  },
  countyInfo: { officeTitle: "County Auditor", notes: "Marriage certificates can also be obtained from the County Auditor in the county where the license was issued." },
  fees: { stateFee: 25, countyFeeRange: "$5–$25", paymentMethods: ["credit card", "check", "money order"] },
  requirements: { primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"], eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"] },
  feeWaivers: [],
  specialNotes: ["Washington State legalized same-sex marriage in December 2012."],
  noIdWorkaround: "Contact the Center for Health Statistics at (360) 236-4300 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
