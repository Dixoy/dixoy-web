import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./campaign.module.css";
import ChristmasBells from "./ChristmasBells";

const title = "Sorteo de amigo secreto online gratis | Amigo Navideño";
const description = "Organiza tu amigo secreto online gratis. Crea un grupo, comparte la invitación por WhatsApp y haz el sorteo para tu familia, amigos o empresa.";
const canonical = "https://dixoy.co/amigosecreto";
const app = "https://app.dixoy.co";
const game = app + "/eventos/amigo-secreto";
const existingAccountLogin = app + "/login?returnTo=" + encodeURIComponent("/eventos/amigo-secreto");

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  robots: { index: true, follow: true },
  openGraph: { title, description, url: canonical, locale: "es_CO", siteName: "DIXOY", type: "website" },
  twitter: { card: "summary", title, description },
};

const steps = [
  { icon: "🎄", title: "Crea tu grupo", text: "Define la fecha y el presupuesto del intercambio." },
  { icon: "💌", title: "Comparte un enlace", text: "Cada invitado entra con Google y se registra por su cuenta." },
  { icon: "🎁", title: "Haz el sorteo", text: "Quien organiza hace el sorteo. Cada participante ve solo a quién le tocó." },
];

const faq = [
  { question: "¿Cómo hago un sorteo de amigo secreto gratis por WhatsApp?", answer: "Crea un grupo en Amigo Navideño, define la fecha y el presupuesto, y comparte el enlace de invitación por WhatsApp. Cuando todos estén inscritos, haz el sorteo desde tu cuenta de organizador." },
  { question: "¿Cómo entra alguien que ya tiene una invitación?", answer: "Abre el enlace que te enviaron, inicia sesión con tu cuenta de Google y registra tu nombre. Si ya te inscribiste, vuelve a Mis participaciones con la misma cuenta." },
  { question: "¿Los demás pueden ver a quién me tocó?", answer: "No. Cada participante consulta su resultado en privado después de que la persona que organiza realice el sorteo." },
];

export default function AmigoSecreto() {
  return (
    <main className={styles.campaign}>
      <div className={styles.top}>
        <Link href="/" aria-label="Volver al inicio de DIXOY">
          <Image src="/logos/logo-dixoy-horizontal.svg" alt="DIXOY" width={150} height={39} priority />
        </Link>
        <Link href="/">Visitar DIXOY</Link>
      </div>
      <section className={styles.hero} aria-labelledby="titulo-amigo-secreto">
        <div className={styles.copy}>
          <p className={styles.kicker}>NAVIDAD CON DIXOY</p>
          <h1 id="titulo-amigo-secreto">Amigo <em>Navideño</em></h1>
          <p className={styles.description}>Organiza un sorteo de amigo secreto online y gratis. Crea tu grupo, comparte un solo enlace por WhatsApp y reúne a tu familia, amigos o equipo.</p>
          <div className={styles.ctas}>
            <a className={styles.mainButton} href={game}>Crear mi grupo gratis</a>
            <a className={styles.altButton} href={game + "?tab=participaciones"}>Ver mis participaciones</a>
          </div>
          <p className={styles.fine}>Continúa con Google. No tienes que descargar nada.</p>
          <p className={styles.invited}><strong>¿Te invitaron?</strong> Usa el enlace que recibiste para entrar al grupo correcto.</p>
          <p className={styles.signInHelp}>¿Ya tienes cuenta de DixApp y necesitas ayuda para entrar? <a href={existingAccountLogin}>Abrir el acceso de DixApp</a>.</p>
        </div>
        <div className={styles.visual} aria-hidden="true">
          <div className={styles.halo} />
          <ChristmasBells className={styles.heroBells} />
          <div className={styles.star2}>✧</div>
          <div className={styles.star3}>✦</div>
          <div className={styles.presentSmall}><i /><b /></div>
          <div className={styles.presentLarge}><i /><b /><span className={styles.tag}>Para ti</span></div>
          <div className={styles.presentBack}><i /><b /></div>
        </div>
      </section>
      <section className={styles.how}>
        <h2>Así funciona</h2>
        <div className={styles.steps}>
          {steps.map((step) => (
            <article key={step.title}>
              <span aria-hidden="true">{step.icon}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className={styles.how} aria-labelledby="preguntas-amigo-secreto">
        <h2 id="preguntas-amigo-secreto">Preguntas sobre el sorteo de amigo secreto</h2>
        <div className={styles.steps}>
          {faq.map(({ question, answer }) => (
            <article key={question}>
              <h3>{question}</h3>
              <p>{answer}</p>
            </article>
          ))}
        </div>
      </section>
      <section className={styles.business}>
        <div><h2>¿Buscas un regalo personalizado?</h2><p>Amigo Navideño es gratis. Si te tocó regalar y quieres algo con nombre, foto o logo, explora los personalizados de DIXOY. Si organizas el intercambio con tu empresa, también puedes conocer DixApp.</p></div>
        <div className={styles.businessLinks}><Link href="/soluciones/personalizado">Ver regalos personalizados</Link><a href={app}>Conoce DixApp</a></div>
      </section>
      <footer className={styles.footer}><span>Una experiencia de DIXOY, creada con DixApp.</span><Link href="/">dixoy.co</Link></footer>
    </main>
  );
}
