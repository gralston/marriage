import { CountyOffice } from "@/types";
import { AL_OFFICES } from "./AL";
import { AZ_COUNTIES } from "./AZ";
import { CA_COUNTIES } from "./CA";
import { CO_OFFICES } from "./CO";
import { CT_COUNTIES } from "./CT";
import { DC_COUNTIES } from "./DC";
import { DE_COUNTIES } from "./DE";
import { FL_COUNTIES } from "./FL";
import { GA_COUNTIES } from "./GA";
import { HI_COUNTIES } from "./HI";
import { IL_COUNTIES } from "./IL";
import { IN_OFFICES } from "./IN";
import { KY_OFFICES } from "./KY";
import { LA_OFFICES } from "./LA";
import { MA_OFFICES } from "./MA";
import { MD_OFFICES } from "./MD";
import { MI_OFFICES } from "./MI";
import { MN_OFFICES } from "./MN";
import { MO_OFFICES } from "./MO";
import { NC_COUNTIES } from "./NC";
import { NH_COUNTIES } from "./NH";
import { NJ_COUNTIES } from "./NJ";
import { NV_COUNTIES } from "./NV";
import { NY_COUNTIES } from "./NY";
import { OH_COUNTIES } from "./OH";
import { OR_OFFICES } from "./OR";
import { PA_COUNTIES } from "./PA";
import { RI_COUNTIES } from "./RI";
import { SC_OFFICES } from "./SC";
import { TN_OFFICES } from "./TN";
import { TX_COUNTIES } from "./TX";
import { VA_OFFICES } from "./VA";
import { WA_COUNTIES } from "./WA";
import { WI_OFFICES } from "./WI";

const countyData: Record<string, CountyOffice[]> = {
  AL: AL_OFFICES,
  AZ: AZ_COUNTIES,
  CA: CA_COUNTIES,
  CO: CO_OFFICES,
  CT: CT_COUNTIES,
  DC: DC_COUNTIES,
  DE: DE_COUNTIES,
  FL: FL_COUNTIES,
  GA: GA_COUNTIES,
  HI: HI_COUNTIES,
  IL: IL_COUNTIES,
  IN: IN_OFFICES,
  KY: KY_OFFICES,
  LA: LA_OFFICES,
  MA: MA_OFFICES,
  MD: MD_OFFICES,
  MI: MI_OFFICES,
  MN: MN_OFFICES,
  MO: MO_OFFICES,
  NC: NC_COUNTIES,
  NH: NH_COUNTIES,
  NJ: NJ_COUNTIES,
  NV: NV_COUNTIES,
  NY: NY_COUNTIES,
  OH: OH_COUNTIES,
  OR: OR_OFFICES,
  PA: PA_COUNTIES,
  RI: RI_COUNTIES,
  SC: SC_OFFICES,
  TN: TN_OFFICES,
  TX: TX_COUNTIES,
  VA: VA_OFFICES,
  WA: WA_COUNTIES,
  WI: WI_OFFICES,
};

/**
 * Get all county offices for a state.
 */
export function getCountyOffices(stateCode: string): CountyOffice[] {
  return countyData[stateCode] || [];
}

/**
 * Find a county office by county name.
 */
export function findCountyOffice(
  stateCode: string,
  countyName: string
): CountyOffice | undefined {
  const offices = countyData[stateCode];
  if (!offices) return undefined;

  // Try exact match first, then case-insensitive
  return (
    offices.find((o) => o.county === countyName) ||
    offices.find(
      (o) => o.county.toLowerCase() === countyName.toLowerCase()
    )
  );
}

/**
 * Check if we have county office data for a state.
 */
export function hasCountyData(stateCode: string): boolean {
  return stateCode in countyData && countyData[stateCode].length > 0;
}
