import { useEffect, useState } from "react";
import { AsciiReveal } from "ascii-reveal";

import Accordion from "@/src/components/Accordion";
import EmailLink from "@/src/components/EmailLink";
import { CONTACTS, CV_PDF_PATH } from "@/src/data/contacts";
import "./style.scss";

const SECTIONS = [
  { href: "#about-me", icon: "ri-creative-commons-by-fill", label: "Summary" },
  { href: "#skills", icon: "ri-settings-3-line", label: "Skills" },
  { href: "#experience", icon: "ri-chat-history-line", label: "Experience" },
  { href: "#education", icon: "ri-file-list-3-fill", label: "Education" },
  { href: "#languages", icon: "ri-translate-2", label: "Languages" },
];

/** Id of the CV section being read: the last one whose top has passed the upper part of the screen. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const sections = ids
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null);
      if (!sections.length) return;
      const line = window.innerHeight * 0.3;
      let current = sections[0].id;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) current = section.id;
      }
      // At the very bottom the last short sections never reach the line.
      const last = sections[sections.length - 1];
      if (last.getBoundingClientRect().bottom <= window.innerHeight + 2) current = last.id;
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    // The CV scrolls inside its own container on desktop and with the page on phones,
    // so listen to every scroll in the capture phase.
    document.addEventListener("scroll", onScroll, { capture: true, passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("scroll", onScroll, { capture: true });
      window.removeEventListener("resize", onScroll);
    };
  }, [ids]);

  return active;
}

const SECTION_IDS = SECTIONS.map((section) => section.href.slice(1));

const Anchors = () => {
  const active = useActiveSection(SECTION_IDS);

  return (
    <AsciiReveal className='accordion-container anchors' preset='decode' origin='top-left'>
      <Accordion title='personal-info' show>
        <ul>
          {SECTIONS.map((section) => (
            <li key={section.href}>
              <a
                href={section.href}
                className={active === section.href.slice(1) ? "active" : undefined}
                aria-current={active === section.href.slice(1) ? "location" : undefined}
              >
                <i className={section.icon} aria-hidden='true'></i>
                {section.label}
              </a>
            </li>
          ))}
          <li>
            <a href={CV_PDF_PATH} target='_blank' rel='noopener noreferrer' download>
              <i className='ri-file-download-line' aria-hidden='true'></i>
              CV (PDF)
            </a>
          </li>
        </ul>
      </Accordion>
      <Accordion title='contact' show>
        <ul>
          <li>
            <EmailLink />
          </li>
          <li>
            <a href={CONTACTS.phone.href}>
              <i className='ri-phone-fill' aria-hidden='true'></i>
              {CONTACTS.phone.label}
            </a>
          </li>
          <li>
            <a href={CONTACTS.linkedin} target='_blank' rel='noopener noreferrer'>
              <i className='ri-linkedin-box-fill' aria-hidden='true'></i>
              linkedin
            </a>
          </li>
          <li>
            <a href={CONTACTS.telegram.href} target='_blank' rel='noopener noreferrer'>
              <i className='ri-telegram-fill' aria-hidden='true'></i>
              {CONTACTS.telegram.label}
            </a>
          </li>
        </ul>
      </Accordion>
    </AsciiReveal>
  );
};

export default Anchors;
