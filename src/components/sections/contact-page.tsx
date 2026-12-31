import {
  ArrowRight,
  BriefcaseBusiness,
  Compass,
  FileCheck2,
  Globe2,
  LockKeyhole,
  Mail,
  MessageCircle,
  Phone,
  Sparkles,
  Users,
} from "lucide-react";
import { isLocalPreview, siteChannels, siteConfig } from "@/config/site";
import { WhatsAppWidget } from "@/components/whatsapp/whatsapp-widget";
import { ContactEnquiryForm } from "./contact-enquiry-form";
import { ContactFaq } from "./contact-faq";
import { ContactHeroBackground } from "./contact-hero-background";
import { Footer } from "../layout/site-footer";
import { Header } from "../layout/site-header";
import shellStyles from "../layout/site-shell.module.css";
import styles from "./contact-page.module.css";

const processSteps = [
  {
    number: "01",
    title: "Discovery",
    copy: "We understand your business, goals, requirements and existing challenges.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Solution & Proposal",
    copy: "We explore suitable solutions and discuss the recommended approach, scope and estimated investment.",
    icon: FileCheck2,
  },
  {
    number: "03",
    title: "Project Kickoff",
    copy: "Once the proposal is approved, we align on milestones, responsibilities and execution.",
    icon: Sparkles,
  },
] as const;

const faqs = [
  [
    "Is the initial consultation free?",
    "The scope and format of an initial discussion can be confirmed when you contact us. No purchase commitment is required to share an enquiry.",
  ],
  [
    "How soon will I receive a response?",
    "We aim to respond to project enquiries within one business day. Timing may vary based on enquiry volume and team availability.",
  ],
  [
    "What information should I share about my project?",
    "Share your business goal, target users, existing systems, required services, expected scope and any relevant timing. Please avoid sending passwords or confidential records in the initial message.",
  ],
  [
    "Do you work with international clients?",
    "Yes. We support remote collaboration for international projects.",
  ],
  [
    "Can you work with my existing website or software?",
    "Yes, where a technical review confirms compatibility. We can assess your existing website or software and discuss appropriate improvements or integrations.",
  ],
  [
    "Will my project information remain confidential?",
    "We handle project details according to our Privacy Policy. Confidentiality obligations for formal work should be confirmed through the agreed proposal or contract.",
  ],
] as const;

const trustItems = [
  { label: "Confidential Discussions", icon: LockKeyhole },
  { label: "Direct Expert Communication", icon: Users },
  { label: "Transparent Project Scope", icon: BriefcaseBusiness },
  { label: "No-Obligation Initial Discussion", icon: Globe2 },
] as const;

export function ContactPage() {
  const phone = siteChannels.publicContactVisibility.phone
    ? siteConfig.phone.value
    : null;
  const email = siteConfig.email.value || null;
  const channels = [
    ...(email
      ? [
          {
            label: "Email Us",
            copy: "Share your project requirements directly with our team.",
            action: "Send an Email",
            href: `mailto:${email}`,
            contactValue: email,
            icon: Mail,
          },
        ]
      : []),
    ...(phone
      ? [
          {
            label: "Call Us",
            copy: `Speak directly with our team about your business requirements. ${siteConfig.workingHours.value.display}`,
            action: "Make a Call",
            href: `tel:${phone.replace(/[^\d+]/g, "")}`,
            contactValue: phone,
            icon: Phone,
          },
        ]
      : []),
  ];
  return (
    <>
      <a className={shellStyles.skipLink} href="#contact-main">
        Skip to contact content
      </a>
      <Header activePage="contact" />
      <WhatsAppWidget localPreview={isLocalPreview()} />
      <main id="contact-main" tabIndex={-1}>
        <section className={styles.hero}>
          <ContactHeroBackground />
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <span className={styles.eyebrow}>
                LET&apos;S BUILD SOMETHING TOGETHER
              </span>
              <h1>
                Great Ideas Start With a <span>Conversation.</span>
              </h1>
              <p>
                From AI automation and web or app development to search, digital
                marketing, UI/UX design and branding, let&apos;s turn your
                business ambitions into practical solutions.
              </p>
              <ul className={styles.communicationPoints}>
                <li>
                  <MessageCircle aria-hidden="true" size={20} />
                  <span>
                    <strong>Direct Expert Communication</strong>Connect directly
                    with our technology and creative team.
                  </span>
                </li>
                <li>
                  <ArrowRight aria-hidden="true" size={20} />
                  <span>
                    <strong>Solutions Tailored to Your Business</strong>Explore
                    the right approach for your goals and challenges.
                  </span>
                </li>
                <li>
                  <LockKeyhole aria-hidden="true" size={20} />
                  <span>
                    <strong>Confidential &amp; Professional Discussions</strong>
                    Share your requirements with confidence.
                  </span>
                </li>
              </ul>
              <p className={styles.availability}>
                <span aria-hidden="true" />
                Serving businesses in Delhi NCR and worldwide.
              </p>
            </div>
            <ContactEnquiryForm />
          </div>
        </section>

        <section className={styles.channels}>
          <div className={styles.container}>
            <header className={styles.sectionHeading}>
              <span>CONNECT WITH OUR TEAM</span>
              <h2>Choose How We Connect.</h2>
              <p>Different ways to start a meaningful conversation.</p>
            </header>
            {channels.length > 0 && (
              <div className={styles.channelGrid} data-count={channels.length}>
                {channels.map(
                  ({ label, copy, action, href, contactValue, icon: Icon }) => (
                    <article className={styles.channelCard} key={label}>
                      <Icon aria-hidden="true" size={25} strokeWidth={1.8} />
                      <div className={styles.channelContent}>
                        <h3>{label}</h3>
                        <p>{copy}</p>
                        {contactValue && (
                          <a className={styles.channelValue} href={href}>
                            {contactValue}
                          </a>
                        )}
                      </div>
                      <a href={href}>
                        {action} <ArrowRight aria-hidden="true" size={16} />
                      </a>
                    </article>
                  ),
                )}
              </div>
            )}
          </div>
        </section>

        <section className={styles.process}>
          <div className={styles.container}>
            <header className={styles.sectionHeading}>
              <span>FROM CONVERSATION TO EXECUTION</span>
              <h2>What Happens After You Contact Us?</h2>
            </header>
            <div className={styles.processGrid}>
              {processSteps.map((step) => (
                <article className={styles.processCard} key={step.number}>
                  <span className={styles.stepNumber}>{step.number}</span>
                  <span className={styles.stepIcon}>
                    <step.icon aria-hidden="true" size={20} strokeWidth={1.7} />
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className={styles.trustStrip}
          aria-labelledby="contact-trust-heading"
        >
          <div className={styles.container}>
            <h2 id="contact-trust-heading">
              Your Ideas. Your Business. Our Commitment.
            </h2>
            <div className={styles.trustGrid}>
              {trustItems.map(({ label, icon: Icon }) => (
                <div className={styles.trustItem} key={label}>
                  <Icon aria-hidden="true" size={20} strokeWidth={1.8} />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.faq}>
          <div className={styles.container}>
            <header className={styles.sectionHeading}>
              <span>COMMON QUESTIONS</span>
              <h2>Before We Get Started.</h2>
            </header>
            <ContactFaq faqs={faqs} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
