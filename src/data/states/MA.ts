import { StateMarriageRecords } from "@/types";

export const MA: StateMarriageRecords = {
  stateCode: "MA",
  stateName: "Massachusetts",
  recordStructure: "mixed",
  stateOffice: {
    name: "Massachusetts Registry of Vital Records and Statistics",
    address: "150 Mount Vernon St, 1st Floor, Dorchester, MA 02125-3105",
    phone: "(617) 740-2600",
    website: "https://www.mass.gov/orgs/registry-of-vital-records-and-statistics",
    hours: "Monday–Friday 8:45 AM – 5:00 PM ET",
    recordsFrom: 1841,
  },
  stateRequestMethods: {
    online: { url: "https://www.vitalchek.com/v/vital-records/massachusetts", provider: "vitalchek", fee: 20, additionalFee: 13.75 },
    mail: { address: "Registry of Vital Records, 150 Mount Vernon St, 1st Floor, Dorchester, MA 02125", processingTime: "4–6 weeks", fee: 20 },
    inPerson: { locations: "Registry of Vital Records, 150 Mount Vernon St, Dorchester, MA 02125", processingTime: "Same day", fee: 20 },
  },
  countyInfo: { officeTitle: "City or Town Clerk", notes: "Marriage certificates can also be obtained from the City or Town Clerk where the marriage took place. Massachusetts was the first state to legalize same-sex marriage (2004)." },
  fees: { stateFee: 20, countyFeeRange: "$10–$20", paymentMethods: ["credit card", "check", "money order"] },
  requirements: { primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"], eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"] },
  feeWaivers: [
    {
      eligibility: "Indigent individuals who cannot afford the fee",
      howToClaim: "Request a fee waiver from the City or Town Clerk. Proof of public assistance enrollment or a declaration of financial hardship may be required.",
    },
    {
      eligibility: "Domestic violence victims needing records for abuse prevention orders",
      howToClaim: "Fees may be waived when the record is needed in connection with a 209A abuse prevention order. Contact the local City or Town Clerk.",
      citation: "M.G.L. ch. 209A, § 3",
    },
  ],
  noIdWorkaround: "Contact the Registry at (617) 740-2600 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
