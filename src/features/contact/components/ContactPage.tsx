import { Mail, Phone } from "lucide-react";
import styles from "./ContactPage.module.css";

const contacts = [
  { name: "Priya Basumatary", role: "General Contact", phone: "863817 9305", email: "bt25cse056@iiitn.ac.in" },
  { name: "Harshit Soni", role: "Corporate Team", phone: "63996 53369", email: "bt25eci010@iiitn.ac.in" },
  { name: "Udbhav Krishn", role: "Marketing Team", phone: "95714 14072", email: "bt25csd003@iiitn.ac.in" },
  { name: "Balwant Yadav", role: "Hospitality Team", phone: "81035 41189", email: "bt25ece052@iiitn.ac.in" },
  { name: "Lakshit Verma", role: "Technical Support", phone: "81078 30244", email: "bt25csh002@iiitn.ac.in" },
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
