"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import styles from "./contact-page.module.css";

export function ContactFaq({
  faqs,
}: {
  faqs: readonly (readonly [question: string, answer: string])[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className={styles.faqList}>
      {faqs.map(([question, answer], index) => {
        const isOpen = openIndex === index;
        const answerId = `contact-faq-answer-${index}`;

        return (
          <article className={styles.faqItem} key={question}>
            <h3>
              <button
                aria-controls={answerId}
                aria-expanded={isOpen}
                className={styles.faqTrigger}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                type="button"
              >
                {question}
                <ChevronDown
                  aria-hidden="true"
                  className={styles.faqChevron}
                  size={19}
                  strokeWidth={1.8}
                />
              </button>
            </h3>
            <div
              aria-hidden={!isOpen}
              className={styles.faqAnswer}
              id={answerId}
              role="region"
            >
              <div className={styles.faqAnswerInner}>
                <p>{answer}</p>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
