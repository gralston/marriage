import { StateMarriageRecords } from "@/types";

export const NC: StateMarriageRecords = {
  stateCode: "NC",
  stateName: "North Carolina",
  recordStructure: "mixed",
  stateOffice: {
    name: "North Carolina Vital Records",
    address: "1903 Mail Service Center, Raleigh, NC 27699-1903",
    phone: "(919) 733-3000",
    website: "https://vitalrecords.nc.gov/",
    hours: "Monday–Friday 8:00 AM – 5:00 PM ET",
    recordsFrom: 1962,
  },
  stateRequestMethods: {
    online: { url: "https://www.vitalchek.com/v/vital-records/north-carolina", provider: "vitalchek", fee: 24, additionalFee: 13.75 },
    mail: { address: "Vital Records, 1903 Mail Service Center, Raleigh, NC 27699-1903", processingTime: "4–8 weeks", fee: 24 },
    inPerson: { locations: "Vital Records, 225 N McDowell St, Raleigh, NC 27603", processingTime: "Same day", fee: 24 },
  },
  countyInfo: { officeTitle: "Register of Deeds", notes: "Marriage certificates can also be obtained from the Register of Deeds in the county where the license was issued." },
  fees: { stateFee: 24, countyFeeRange: "$10–$25", paymentMethods: ["credit card", "check", "money order"] },
  requirements: { primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"], eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"] },
  feeWaivers: [
    {
      eligibility: "Domestic violence victims needing records for protective order proceedings",
      howToClaim: "Fees may be waived when the record is needed in connection with a domestic violence protective order. Contact the Register of Deeds or Vital Records at (919) 733-3000.",
      citation: "N.C. Gen. Stat. § 50B-2",
    },
  ],
  noIdWorkaround: "Contact Vital Records at (919) 733-3000 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
