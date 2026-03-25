import { StateMarriageRecords } from "@/types";

export const AZ: StateMarriageRecords = {
  stateCode: "AZ",
  stateName: "Arizona",
  recordStructure: "county",
  stateOffice: {
    name: "Arizona Department of Health Services — Vital Records",
    address: "PO Box 3887, Phoenix, AZ 85030",
    phone: "(602) 364-1300",
    website: "https://azdhs.gov/vital-records/index.php",
    hours: "Monday–Friday 8:00 AM – 5:00 PM MST",
    notes: "Arizona does NOT issue marriage certificates at the state level. Contact the Clerk of Superior Court in the county where the marriage license was issued.",
  },
  countyInfo: {
    officeTitle: "Clerk of the Superior Court",
    directoryUrl: "https://www.azcourts.gov/AZ-Courts/County-Superior-Courts",
    notes: "Marriage certificates in Arizona are issued exclusively by the Clerk of the Superior Court in the county where the license was obtained.",
  },
  fees: {
    countyFeeRange: "$6–$26",
    paymentMethods: ["credit card", "check", "money order", "cash"],
  },
  requirements: {
    primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"],
    eligibleRequestors: ["Either spouse", "Legal representative", "Attorney"],
  },
  feeWaivers: [],
  specialNotes: [
    "Arizona marriage certificates are only available from the county Clerk of the Superior Court — the state does not maintain marriage records.",
  ],
  noIdWorkaround: "Contact the Clerk of the Superior Court in the county where you were married to discuss alternative ID options.",
  lastVerified: "2025-03-01",
};
