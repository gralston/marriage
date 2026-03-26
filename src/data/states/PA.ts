import { StateMarriageRecords } from "@/types";

export const PA: StateMarriageRecords = {
  stateCode: "PA",
  stateName: "Pennsylvania",
  recordStructure: "mixed",
  stateOffice: {
    name: "Pennsylvania Department of Health — Division of Vital Records",
    address: "PO Box 1528, New Castle, PA 16103",
    phone: "(724) 656-3100",
    website: "https://www.pa.gov/agencies/health/programs/vital-records/",
    hours: "Monday–Friday 8:00 AM – 4:30 PM ET",
    recordsFrom: 1885,
  },
  stateRequestMethods: {
    online: { url: "https://www.vitalchek.com/v/vital-records/pennsylvania", provider: "vitalchek", fee: 20, additionalFee: 13.75 },
    mail: { address: "Division of Vital Records, PO Box 1528, New Castle, PA 16103", processingTime: "4–8 weeks", fee: 20 },
    inPerson: { locations: "Division of Vital Records, 101 S Mercer St, New Castle, PA 16101", processingTime: "Same day", fee: 20 },
  },
  countyInfo: { officeTitle: "Register of Wills / Clerk of Orphans' Court", notes: "Marriage certificates can also be obtained from the county office (varies by county — may be the Register of Wills, Clerk of Orphans' Court, or Marriage License Bureau)." },
  fees: { stateFee: 20, countyFeeRange: "$5–$20", paymentMethods: ["credit card", "check", "money order"] },
  requirements: { primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"], eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"] },
  feeWaivers: [
    {
      eligibility: "Indigent individuals who cannot afford the fee",
      howToClaim: "File a petition with the court requesting a fee waiver based on financial hardship. Proof of public assistance enrollment may be required.",
    },
    {
      eligibility: "Domestic violence victims needing records for Protection From Abuse (PFA) orders",
      howToClaim: "Fees may be waived when the record is needed in connection with a PFA proceeding. Contact the county Register of Wills or Vital Records at (724) 656-3100.",
      citation: "23 Pa.C.S. § 6106(b)",
    },
  ],
  noIdWorkaround: "Contact Vital Records at (724) 656-3100 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
