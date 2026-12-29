import {SKILLS, type Skill} from './constants';
export function folioSkills(): Skill[]{return Object.values(SKILLS).map(skill=>({...skill,shortDescription:'Interactive decorative key'}));}
