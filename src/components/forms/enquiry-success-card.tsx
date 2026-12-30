import { Check } from "lucide-react";
import styles from "./enquiry-success-card.module.css";

export function EnquirySuccessCard() {
  return (
    <div aria-live="polite" className={styles.card} role="status">
      <span aria-hidden="true" className={styles.checkmark}>
        <Check size={18} strokeWidth={3} />
      </span>
      <div>
        <h3 className={styles.heading}>
          Thank You! Enquiry Submitted Successfully.
        </h3>
        <p className={styles.description}>
          Thank you for reaching out to Baizron Technology.
        </p>
      </div>
    </div>
  );
}
