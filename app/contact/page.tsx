import type { Metadata } from "next";
import Image from "next/image";

import homeClasses from "@/styles/Home.module.css";
import classes from "@/styles/Contact.module.css";

import { CONTACT_LINKS } from "@/content/links";
import EmailCopy from "@/components/EmailCopy";

export const metadata: Metadata = {
  title: "Contact - Kristina Khaspekova",
};

const EMAIL = "k.khaspekova@gmail.com";

// Contact page (Figma node 7:7010). The footer row is rendered by Footer.tsx.
export default function ContactPage() {
  return (
    <div className={homeClasses.homeContainer}>
      {/* the orange gradient is hidden here in Figma; see app/page.tsx
          for how to bring it back */}

      <section className={classes.intro}>
        <p className={classes.text}>
          Currently based partly in Berlin and partly in Amsterdam. Open for
          opportunities and happy to talk about design, AI, neurodivergence, or
          just to talk shop.
        </p>

        <div className={classes.links}>
          {CONTACT_LINKS.map((link) => (
            <a
              key={link.title}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={classes.link}
            >
              <span>{link.title}</span>
              <Image
                src="/icons/arrow-up-right-28.svg"
                alt=""
                width={28}
                height={28}
              />
            </a>
          ))}
        </div>
      </section>

      {/* big email lettering from Figma; click copies the address */}
      <EmailCopy email={EMAIL} />
    </div>
  );
}
