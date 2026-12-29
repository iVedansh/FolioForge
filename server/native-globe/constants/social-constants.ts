import {ff,safe} from "./ff-data";
import type {SocialLink} from "@/types/portfolio-types";
export const MY_SOCIALS:SocialLink[]=[{name:"Linkedin",href:safe(ff.linkedin),icon:"/assets/socials/linkedIn.svg"},{name:"GitHub",href:safe(ff.github),icon:"/assets/socials/github.svg"}].filter(s=>s.href);
export const CONTACT_EMAIL=ff.email||"";
