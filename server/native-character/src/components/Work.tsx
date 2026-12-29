import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";
import { config } from "../config";
import { Link } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

const Work = () => {
  useEffect(() => {
    // Keep horizontal motion only when cards fit the viewport vertically.
    const section=document.querySelector<HTMLElement>('.work-section');
    const track=document.querySelector<HTMLElement>('.work-flex');
    if(!section||!track)return;
    const mm=gsap.matchMedia();
    mm.add('(min-width: 1024px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)',()=>{
      const distance=()=>Math.max(0,track.scrollWidth-track.clientWidth);
      section.classList.add('work-horizontal');
      if(!distance()||track.scrollHeight>window.innerHeight-160){section.classList.remove('work-horizontal');return;}
      const tween=gsap.to(track,{x:()=>-distance(),ease:'none',scrollTrigger:{trigger:section,start:'top top',end:()=>'+='+distance(),scrub:1,pin:true,invalidateOnRefresh:true}});
      return()=>{tween.scrollTrigger?.kill();tween.kill();section.classList.remove('work-horizontal');gsap.set(track,{clearProps:'transform'})};
    });
    return()=>mm.revert();
  }, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {config.projects.slice(0, 5).map((project, index) => (
            <div className="work-box" key={project.id}>
              <div className="work-info">
                <div className="work-title">
                  <h3>{String(index+1).padStart(2,'0')}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.technologies}</p><p>{project.description}</p>{project.link&&<a className="project-open" href={project.link} target="_blank" rel="noopener noreferrer">View project ↗</a>}
              </div>
              <WorkImage image={project.image} alt={project.title} link={project.link} />
            </div>
          ))}
          {/* See All Works Button */}
          <div className="work-box work-box-cta">
            <div className="see-all-works">
              <h3>Want to see more?</h3>
              <p>Explore all of my projects and creations</p>
              <Link to="/myworks" className="see-all-btn" data-cursor="disable">
                See All Works →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
