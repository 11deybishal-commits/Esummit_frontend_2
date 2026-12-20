import { Mail, Phone } from "lucide-react";
import styles from "./ContactPage.module.css";

const contacts = [
  { name: "Lissa Jain", role: "General Contact", phone: "8247356294", email: "esummit@iiitn.ac.in" },
  { name: "Lakshya Rajdev", role: "Corporate Team", phone: "7889296396", email: "esummit.externalrelations@iiitn.ac.in" },
  { name: "Chakshu Shetty", role: "Marketing Team", phone: "8328036108", email: "esummit.externalrelations@iiitn.ac.in" },
  { name: "Priyanka Pawar", role: "Hospitality Team", phone: "8055016110", email: "esummit.externalrelations@iiitn.ac.in" },
  { name: "Dhruv Khandelwal", role: "Technical Support", phone: "9389884955", email: "esummit@iiitn.ac.in" },
];

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <span className={styles.label}>E-SUMMIT ’27 / IIIT NAGPUR</span>
          <h1>CONTACT <span>US.</span></h1>
          <p>Have a question? Get in touch with the team.</p>
        </header>
        <section className={styles.contacts} aria-label="Contact the E-Summit team">
          {contacts.map((contact, index) => (
            <article className={styles.card} key={contact.name}>
              <div className={styles.cardTop}><span>CONTACT / {String(index + 1).padStart(2, "0")}</span><span aria-hidden="true" className={styles.bolt} /></div>
              <h2>{contact.name}</h2>
              <p className={styles.role}>{contact.role}</p>
              <div className={styles.details}>
                <a href={`tel:+91${contact.phone}`}><Phone size={17} aria-hidden="true" /><span>+91 {contact.phone}</span></a>
                <a href={`mailto:${contact.email}`}><Mail size={17} aria-hidden="true" /><span>{contact.email}</span></a>
              </div>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
