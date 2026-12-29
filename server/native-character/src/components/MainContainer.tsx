import ExtraSections from "../ExtraSections";
import {config,content} from "../config";
import { PropsWithChildren, useEffect, useState } from "react";
import About from "./About";
import Career from "./Career";
import Contact from "./Contact";
import Cursor from "./Cursor";
import Landing from "./Landing";
import Navbar from "./Navbar";
import SocialIcons from "./SocialIcons";
import WhatIDo from "./WhatIDo";
import Work from "./Work";

import CallToAction from "./CallToAction";
import setSplitText from "./utils/splitText";

const MainContainer = ({ children }: PropsWithChildren) => {
  const [isDesktopView, setIsDesktopView] = useState<boolean>(
    window.innerWidth > 1024
  );
  const [isMobile] = useState<boolean>(window.innerWidth <= 768);
  const [shouldRenderCharacter, setShouldRenderCharacter] = useState(false);

  useEffect(() => {
    const resizeHandler = () => {
      setSplitText();
      setIsDesktopView(window.innerWidth > 1024);
    };
    resizeHandler();
    window.addEventListener("resize", resizeHandler);
    return () => {
      window.removeEventListener("resize", resizeHandler);
    };
  }, []);

  useEffect(() => {
    if (window.innerWidth <= 1024) return;

    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    let idleId: number | undefined;
    const win = window as Window & {
      requestIdleCallback?: (callback: IdleRequestCallback, options?: IdleRequestOptions) => number;
      cancelIdleCallback?: (handle: number) => void;
    };

    const mountCharacter = () => setShouldRenderCharacter(true);

    if (typeof win.requestIdleCallback === "function") {
      idleId = win.requestIdleCallback(mountCharacter, { timeout: 1500 });
    } else {
      timeoutId = setTimeout(mountCharacter, 1200);
    }

    return () => {
      if (idleId !== undefined && typeof win.cancelIdleCallback === "function") {
        win.cancelIdleCallback(idleId);
      }
      if (timeoutId !== undefined) {
        clearTimeout(timeoutId);
      }
    };
  }, []);

  return (
    <div className="container-main">
      <Cursor />
      <Navbar />
      <SocialIcons />
      {isDesktopView && !isMobile && shouldRenderCharacter && children}
      <div className="container-main">
        <Landing />
        {config.about.description && <About />}
        {content.skills.length>0 && <WhatIDo />}
        {config.experiences.length>0 && <Career />}
        {config.projects.length>0 && <Work />}
        {content.skills.length>0 && <section id="skills" className="section-container ff-detail-section"><h2>Skills</h2><p>{content.skills.join(" · ")}</p></section>}
        <ExtraSections sections={content.customSections}/>
        {config.contact.linkedin && <CallToAction />}
        {(config.contact.email||config.contact.github||config.contact.linkedin||config.social.location) && <Contact />}
        {(["education","certifications"] as const).map(k=>content[k].length>0 && <section key={k} id={k} className="section-container ff-detail-section"><h2>{k==="education"?"Education":"Certifications"}</h2>{content[k].map((row,i)=><article key={i}>{/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(row.image||'')&&<img src={row.image} alt="Certificate" loading="lazy" style={{maxWidth:"100%",maxHeight:360,objectFit:"contain"}}/>}{Object.entries(row).filter(([key,value])=>key!=="link"&&key!=="image"&&value).map(([key,value])=><p key={key}>{value}</p>)}{/^https?:\/\//i.test(row.link||'')&&<a href={row.link} target="_blank" rel="noopener noreferrer">View credential</a>}</article>)}</section>)}
      </div>
    </div>
  );
};

export default MainContainer;
