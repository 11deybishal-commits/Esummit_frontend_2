import Image from "next/image";
import styles from "./TeamPage.module.css";

const team = [
  { name: "Lakshit", role: "Lead", image: "/team/lakshit.webp", linkedin: "https://www.linkedin.com/in/lakshit-verma-933a56379/", github: "https://github.com/yummyPancake2607" },
  { name: "Tushar", role: "Co-lead", image: "/team/Tushar%20Agarwal.webp", linkedin: "https://www.linkedin.com/in/tushar-agarwal-205b01374/", github: "https://github.com/tushar-313" },
  { name: "Aviral", role: "SRC", image: "/team/aviral.webp", linkedin: "https://www.linkedin.com/in/aviral-joshi-a98a67373/", github: "https://github.com/aviraL27" },
  { name: "Bishal", role: "Member", image: "/team/bishal.webp", linkedin: "https://www.linkedin.com/in/bishal-dey11/", github: "https://github.com/11deybishal-commits" },
  { name: "Aditya Singh", role: "Member", image: "/team/aditya%20Singh.webp", linkedin: "https://www.linkedin.com/in/aditya-singh-80827935a/", github: "https://github.com/adiscripts03" },
  { name: "Aaditya Chouhan", role: "Junior Member", image: "/team/aaditya%20choudhary.webp", linkedin: "https://www.linkedin.com/in/aaditya-chouhan-28329b432", github: "https://github.com/Aaditya-Chouhan" },
  { name: "Kunal Harshad Rathi", role: "Junior Member", image: "/team/Kunal.webp", linkedin: "https://www.linkedin.com/in/kunalrathi0143/", github: "https://github.com/kunalrathi17" },
];

const groups = [
  { title: "Lead & Co-lead", roles: ["Lead", "Co-lead"] },
  { title: "SRC", roles: ["SRC"] },
  { title: "Members", roles: ["Member"] },
  { title: "Junior Members", roles: ["Junior Member"] },
];

export default function TeamPage() {
  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <div><span className={styles.stamp}>E-SUMMIT ’27 / IIIT NAGPUR</span><h1>THE <span>TEAM.</span></h1><p>Meet the people behind the build.</p></div>
          <div className={styles.headerTag} aria-hidden="true"><span>THE GARAGE EDITION</span><strong>07 / CREW</strong></div>
        </header>
        <section className={styles.section} aria-label="Team members">
          <div className={styles.sectionBar}><span>CREW MANIFEST</span><span>IIIT NAGPUR / 2027</span></div>
          {groups.map((group) => (
            <section className={styles.group} key={group.title} aria-label={group.title}>
              <h2 className={styles.groupTitle}>{group.title}</h2>
              <div className={styles.grid}>
            {team.filter((member) => group.roles.includes(member.role)).map((member) => (
              <article className={styles.card} key={member.name}>
                <div className={styles.photo}><Image src={member.image} alt={member.name} fill sizes="(max-width: 600px) 80vw, (max-width: 1000px) 40vw, 25vw" className={styles.portrait} /><span className={styles.number}>NO. {String(team.indexOf(member) + 1).padStart(2, "0")}</span></div>
                <div className={styles.cardBody}>
                  <p className={styles.role}>{member.role}</p><h3>{member.name}</h3>
                  <div className={styles.socials}>
                    <a href={member.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} on LinkedIn`}>LinkedIn <span aria-hidden="true">↗</span></a>
                    <a href={member.github} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} on GitHub`}>GitHub <span aria-hidden="true">↗</span></a>
                  </div>
                </div>
              </article>
            ))}
              </div>
            </section>
          ))}
        </section>
      </div>
    </div>
  );
}
