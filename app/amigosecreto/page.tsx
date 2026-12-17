import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./campaign.module.css";
import ChristmasBells from "./ChristmasBells";

const title = "Amigo secreto online gratis | Amigo Navideño de DIXOY";
const description = "Haz un sorteo de amigo secreto online gratis. Crea un grupo para tu familia, amigos o empresa, comparte un enlace y organiza el intercambio de regalos.";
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
          <h1 id="titulo-amigo-secreto">Amigo <em>Navideño</em>: amigo secreto online</h1>
          <p className={styles.description}>Organiza el intercambio de regalos de tu equipo, familia o amigos. Un solo enlace para invitar a todos.</p>
          <div className={styles.ctas}>
            <a className={styles.mainButton} href={game}>Crear mi grupo gratis</a>
            <a className={styles.altButton} href={game + "?tab=participaciones"}>Ver mis participaciones</a>
          </div>
          <p className={styles.fine}>Entra con Google. Si quieres volver en un toque, <a href={game + "#instalar-amigo-navideno"}>añade Amigo Navideño a tu pantalla de inicio</a>.</p>
          <p className={styles.signInHelp}>¿El botón de Google te devuelve al inicio? Si ya tienes una cuenta de DixApp, <a href={existingAccountLogin}>entra con Google desde DixApp</a>.</p>
          <p className={styles.fine}>¿Te invitaron? Abre el enlace que te envió quien organiza.</p>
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
        <h2 id="preguntas-amigo-secreto">Preguntas antes del sorteo</h2>
        <div className={styles.steps}>
          <article><h3>¿Cómo hago un sorteo de amigo secreto por internet?</h3><p>Crea el grupo, elige una fecha y un presupuesto, comparte la invitación y espera a que todos se inscriban. Quien organiza realiza el sorteo.</p></article>
          <article><h3>¿Puedo encontrar mi grupo en Google?</h3><p>Google puede mostrar esta página pública, no los grupos. Para entrar a tu grupo, abre el enlace privado que te compartió quien organiza.</p></article>
          <article><h3>¿Cómo lo guardo en mi celular?</h3><p><a href={game + "#instalar-amigo-navideno"}>Abre Amigo Navideño</a> y sigue las indicaciones para añadirlo a la pantalla de inicio. No necesitas App Store ni Google Play.</p></article>
        </div>
      </section>
      <section className={styles.business}>
        <div><h2>¿Celebras con tu empresa?</h2><p>En DIXOY hacemos regalos corporativos personalizados. Y con DixApp te ayudamos a gestionar tu negocio.</p></div>
        <div className={styles.businessLinks}><Link href="/soluciones/personalizado">Ver regalos corporativos</Link><a href={app}>Conoce DixApp</a></div>
      </section>
      <footer className={styles.footer}><span>Una experiencia de DIXOY, creada con DixApp.</span><Link href="/">dixoy.co</Link></footer>
    </main>
  );
}
