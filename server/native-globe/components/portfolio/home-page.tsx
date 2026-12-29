"use client";

import ExtraSections from "../ExtraSections";
import {ff,rows,safe} from "@/constants/ff-data";
import { type FC } from "react";
import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Services } from "@/components/sections/services";
import { Projects } from "@/components/sections/projects";
import { Experiences } from "@/components/sections/experiences";
import { Testimonial } from "@/components/sections/testimonial";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { PageLoader } from "@/components/portfolio/page-loader";
import { GlobeLayer } from "@/components/globe/globe-layer";

export const HomePage: FC = () => (
  <>
    <PageLoader />
    <GlobeLayer />
    <div id="site-content" className="relative z-10 w-full">
      <Navbar />
      <Hero />
      {(ff.bio||ff.skills)&&<About />}
      
      {rows("projects").length>0&&<Projects />}
      {rows("experience").length>0&&<Experiences />}
      {["education","certifications"].map(k=>rows(k).length>0&&<section key={k} id={k} className="c-space ff-compact-section"><h2 className="text-heading capitalize">{k}</h2>{rows(k).map((r,i)=><article key={i} className="glass p-6 my-4"><h3>{r.title||r.degree}</h3><p>{r.issuer||r.institution}</p><p>{r.date||r.dates}</p><p>{r.description}</p>{/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(r.image||'')&&<img src={r.image} alt="Certificate" loading="lazy" style={{maxWidth:"100%",maxHeight:360,objectFit:"contain"}}/>}{/^https?:\/\//i.test(r.link||'')&&<a href={r.link} target="_blank" rel="noopener noreferrer">Verify credential</a>}</article>)}</section>)}
      {(ff.email||safe(ff.linkedin)||safe(ff.github)||safe(ff.website))&&<section id="contact" className="c-space ff-compact-section"><div className="ff-contact-panel"><h2 className="text-heading">Contact</h2>{ff.email&&<a href={"mailto:"+ff.email}>{ff.email}</a>}<div className="ff-contact-links">{["linkedin","github","website"].map(k=>safe(ff[k])&&<a key={k} href={safe(ff[k])} target="_blank" rel="noopener noreferrer">{k}</a>)}</div></div></section>}
      <ExtraSections sections={ff.customSections}/>
      <Footer />
    </div>
  </>
);
