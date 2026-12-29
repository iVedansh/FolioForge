import {rows} from "./ff-data";
import type {Experience} from "@/types/portfolio-types";
export const EXPERIENCES:Experience[]=rows("experience").map(p=>({title:p.role||"Experience",job:p.company||"",date:p.dates||"",contents:[p.description||""]}));
