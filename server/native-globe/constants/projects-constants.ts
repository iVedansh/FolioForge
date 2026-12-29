import {rows} from "./ff-data";
import {projectPresentation} from "./project-links.mjs";
import { type Transition } from "motion/react";
import { type Project } from "@/types/portfolio-types";

export const MY_PROJECTS: Project[] = rows('projects').map((p,i)=>({id:i+1,...projectPresentation(p),category:p.technologies||'',description:p.description||'',subDescription:[],logo:'',image:/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(p.image||'')?p.image:'',accent:'from-aqua/40 to-royal/10',tags:[]}));

export const TILT_SPRING: Transition = { stiffness: 200, damping: 18 };

export const TILT_RANGE: { x: [number, number]; y: [number, number] } = {
  x: [10, -10],
  y: [-14, 14],
};

export const TRACK_SPRING: Transition = { stiffness: 60, damping: 20 };

export const PREVIEW_WINDOW = 1;
