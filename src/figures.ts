import { FIGURES as SYSTEM_FIGURES } from "./SystemFigures";
import { MELON_BOX_FIGURES } from "./MelonBoxFigures";
import { HUSSLE_FIGURES } from "./HussleFigures";
import { KAPULI_FIGURES } from "./KapuliFigures";
import { LIBRARY_FIGURES } from "./LibraryFigures";
import { PRESTIGE_FIGURES } from "./PrestigeFigures";
import { NEO_FIGURES } from "./NeoFigures";
import { FX_FIGURES } from "./FxFigures";
import { LIGHTHOUSE_FIGURES } from "./LighthouseFigures";

// Every interactive figure a case study can show, by name.
export const FIGURES = {
  ...SYSTEM_FIGURES,
  ...MELON_BOX_FIGURES,
  ...HUSSLE_FIGURES,
  ...KAPULI_FIGURES,
  ...LIBRARY_FIGURES,
  ...PRESTIGE_FIGURES,
  ...NEO_FIGURES,
  ...FX_FIGURES,
  ...LIGHTHOUSE_FIGURES,
};
export type FigureName = keyof typeof FIGURES;
