import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import s from "./campaign.module.css";

export const metadata: Metadata = {
  title:"Amigo secreto de Navidad gratis | DIXOY",
  description:"Organiza el intercambio de regalos de tu empresa, familia o amigos. Sorteo privado, presupuesto y lista de deseos. Acceso con correo, sin contraseña.",
  alternates:{canonical:"/amigo-secreto"},
  openGraph:{title:"La magia de compartir · Amigo secreto DIXOY",description:"Organiza tu amigo secreto de Navidad gratis con las personas que más quieres.",url:"https://dixoy.co/amigo-secreto",locale:"es_CO",siteName:"DIXOY"},
};
const app = process.env.CF_PAGES_BRANCH && process.env.CF_PAGES_BRANCH!=="main"
  ? "https://staging.app.dixoy.co" : "https://app.dixoy.co";
const game = app+"/eventos/amigo-secreto";
export default function AmigoSecreto(){
  return <div className={s.campaign}>
    <div className={s.top}><Link href="/" aria-label="Volver a DIXOY"><Image src="/logos/logo-dixoy-horizontal.svg" alt="DIXOY" width={150} height={39} unoptimized priority/></Link><Link href="/">Visitar DIXOY ↗</Link></div>
    <section className={s.hero}>
      <div className={s.copy}>
        <p className={s.kicker}>NAVIDAD CON DIXOY</p>
        <h1>La magia está en <em>compartir.</em></h1>
        <p className={s.description}>Organiza tu amigo secreto de Navidad en minutos. Reúne a tu equipo, familia o amigos, comparte las invitaciones y deja que la sorpresa haga el resto.</p>
        <div className={s.ctas}><a className={s.mainButton} href={game}>Crear mi grupo gratis <span aria-hidden="true">↗</span></a><a className={s.altButton} href={game+"?tab=participaciones"}>Ya tengo una invitación</a></div>
        <p className={s.fine}>Con tu correo · Sin contraseña · Sin descargas</p>
      </div>
      <div className={s.visual} aria-hidden="true">
        <div className={s.halo}/><div className={s.star}>✦</div><div className={s.star2}>✧</div><div className={s.star3}>✦</div>
        <div className={s.presentSmall}><i/><b/></div><div className={s.presentLarge}><i/><b/><span className={s.tag}>Para ti</span></div><div className={s.presentBack}><i/><b/></div>
      </div>
    </section>
    <section className={s.how}>
      <h2>Tu sorteo, sin complicaciones.</h2>
      <div className={s.steps}><article><span>🎄</span><h3>Crea tu grupo</h3><p>Añade los nombres, la fecha y el presupuesto del intercambio.</p></article><article><span>✉️</span><h3>Comparte las invitaciones</h3><p>Cada persona guarda el acceso con su correo y puede recuperarlo.</p></article><article><span>🎁</span><h3>Descubre la sorpresa</h3><p>Un sorteo privado sin autoasignaciones y con ideas de regalo.</p></article></div>
    </section>
    <section className={s.business}><div><h2>¿Celebras con tu empresa?</h2><p>Desde regalos corporativos personalizados hasta tecnología para gestionar tu negocio, en DIXOY podemos ayudarte.</p></div><div className={s.businessLinks}><Link href="/soluciones/personalizado">Conoce nuestros regalos corporativos ↗</Link><a href={app}>Explora DixApp ↗</a></div></section>
    <div className={s.footer}><span>Una experiencia gratuita de DIXOY, creada con DixApp.</span><Link href="/">dixoy.co</Link></div>
  </div>;
}
