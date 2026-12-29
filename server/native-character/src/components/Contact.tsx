import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";
import { config } from "../config";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  useEffect(() => {
    const contactTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".contact-section",
        start: "top 80%",
        end: "bottom center",
        toggleActions: "play none none none",
      },
    });

    // Animate title from bottom
    contactTimeline.fromTo(
      ".contact-section h3",
      {
        opacity: 0,
        y: 50,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
      }
    );

    // Animate contact boxes with stagger from bottom
    contactTimeline.fromTo(
      ".contact-box",
      {
        opacity: 0,
        y: 50,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: "power3.out",
      },
      "-=0.4"
    );

    // Clean up
    return () => {
      contactTimeline.kill();
    };
  }, []);

  const links = Object.entries({GitHub:config.contact.github,LinkedIn:config.contact.linkedin,Website:config.contact.website}).filter(([,url])=>Boolean(url));
  return <section className="contact-section section-container" id="contact"><div className="contact-container">
    <h3>{config.developer.fullName}</h3>{config.developer.title && <p className="contact-role">{config.developer.title}</p>}
    <div className="contact-flex">
      {(config.contact.email||config.social.location)&&<div className="contact-box">{config.contact.email&&<><h4>Email</h4><p><a href={`mailto:${config.contact.email}`}>{config.contact.email}</a></p></>}{config.social.location&&<><h4>Location</h4><p>{config.social.location}</p></>}</div>}
      {links.length>0&&<div className="contact-box"><h4>Social</h4>{links.map(([label,url])=><a key={label} href={url} target="_blank" rel="noopener noreferrer" className="contact-social">{label}<MdArrowOutward/></a>)}</div>}
      <div className="contact-box"><h5><MdCopyright/> {new Date().getFullYear()} {config.developer.fullName}</h5></div>
    </div></div></section>;
};
export default Contact;
