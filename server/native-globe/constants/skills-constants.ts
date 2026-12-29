import {ff} from "./ff-data";
export const SKILL_CHIPS=String(ff.skills||"").split(",").map(s=>s.trim()).filter(Boolean);
