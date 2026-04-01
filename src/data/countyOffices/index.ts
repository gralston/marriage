import { CountyOffice } from "@/types";
import { AK_OFFICES } from "./AK";
import { AL_OFFICES } from "./AL";
import { AR_OFFICES } from "./AR";
import { AS_OFFICES } from "./AS";
import { AZ_COUNTIES } from "./AZ";
import { CA_COUNTIES } from "./CA";
import { CO_OFFICES } from "./CO";
import { CT_COUNTIES } from "./CT";
import { DC_COUNTIES } from "./DC";
import { DE_COUNTIES } from "./DE";
import { FL_COUNTIES } from "./FL";
import { GA_COUNTIES } from "./GA";
import { GU_OFFICES } from "./GU";
import { HI_COUNTIES } from "./HI";
import { IA_OFFICES } from "./IA";
import { ID_OFFICES } from "./ID";
import { IL_COUNTIES } from "./IL";
import { IN_OFFICES } from "./IN";
import { KS_OFFICES } from "./KS";
import { KY_OFFICES } from "./KY";
import { LA_OFFICES } from "./LA";
import { MA_OFFICES } from "./MA";
import { MD_OFFICES } from "./MD";
import { ME_OFFICES } from "./ME";
import { MI_OFFICES } from "./MI";
import { MN_OFFICES } from "./MN";
import { MO_OFFICES } from "./MO";
import { MP_OFFICES } from "./MP";
import { MS_OFFICES } from "./MS";
import { MT_OFFICES } from "./MT";
import { NC_COUNTIES } from "./NC";
import { ND_OFFICES } from "./ND";
import { NE_OFFICES } from "./NE";
import { NH_COUNTIES } from "./NH";
import { NJ_COUNTIES } from "./NJ";
import { NM_OFFICES } from "./NM";
import { NV_COUNTIES } from "./NV";
import { NY_COUNTIES } from "./NY";
import { OH_COUNTIES } from "./OH";
import { OK_OFFICES } from "./OK";
import { OR_OFFICES } from "./OR";
import { PA_COUNTIES } from "./PA";
import { PR_OFFICES } from "./PR";
import { RI_COUNTIES } from "./RI";
import { SC_OFFICES } from "./SC";
import { SD_OFFICES } from "./SD";
import { TN_OFFICES } from "./TN";
import { TX_COUNTIES } from "./TX";
import { UT_OFFICES } from "./UT";
import { VA_OFFICES } from "./VA";
import { VI_OFFICES } from "./VI";
import { VT_OFFICES } from "./VT";
import { WA_COUNTIES } from "./WA";
import { WI_OFFICES } from "./WI";
import { WV_OFFICES } from "./WV";
import { WY_OFFICES } from "./WY";

const countyData: Record<string, CountyOffice[]> = {
  AK: AK_OFFICES,
  AL: AL_OFFICES,
  AR: AR_OFFICES,
  AS: AS_OFFICES,
  AZ: AZ_COUNTIES,
  CA: CA_COUNTIES,
  CO: CO_OFFICES,
  CT: CT_COUNTIES,
  DC: DC_COUNTIES,
  DE: DE_COUNTIES,
  FL: FL_COUNTIES,
  GA: GA_COUNTIES,
  GU: GU_OFFICES,
  HI: HI_COUNTIES,
  IA: IA_OFFICES,
  ID: ID_OFFICES,
  IL: IL_COUNTIES,
  IN: IN_OFFICES,
  KS: KS_OFFICES,
  KY: KY_OFFICES,
  LA: LA_OFFICES,
  MA: MA_OFFICES,
  MD: MD_OFFICES,
  ME: ME_OFFICES,
  MI: MI_OFFICES,
  MN: MN_OFFICES,
  MO: MO_OFFICES,
  MP: MP_OFFICES,
  MS: MS_OFFICES,
  MT: MT_OFFICES,
  NC: NC_COUNTIES,
  ND: ND_OFFICES,
  NE: NE_OFFICES,
  NH: NH_COUNTIES,
  NJ: NJ_COUNTIES,
  NM: NM_OFFICES,
  NV: NV_COUNTIES,
  NY: NY_COUNTIES,
  OH: OH_COUNTIES,
  OK: OK_OFFICES,
  OR: OR_OFFICES,
  PA: PA_COUNTIES,
  PR: PR_OFFICES,
  RI: RI_COUNTIES,
  SC: SC_OFFICES,
  SD: SD_OFFICES,
  TN: TN_OFFICES,
  TX: TX_COUNTIES,
  UT: UT_OFFICES,
  VA: VA_OFFICES,
  VI: VI_OFFICES,
  VT: VT_OFFICES,
  WA: WA_COUNTIES,
  WI: WI_OFFICES,
  WV: WV_OFFICES,
  WY: WY_OFFICES,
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
