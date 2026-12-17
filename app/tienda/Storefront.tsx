"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import styles from "./store.module.css";

type Category =
  | "Todos"
  | "Textil corporativo"
  | "Regalos y personalizados"
  | "Promocionales"
  | "Imagen y espacios";

type CatalogMode = "Personalizables" | "Listos para comprar";

const catalogModes: CatalogMode[] = ["Personalizables", "Listos para comprar"];

type Product = {
  id: string;
  name: string;
  category: Exclude<Category, "Todos">;
  description: string;
  image: string;
  imageAlt?: string;
  example?: { image: string; alt: string };
  catalogPhoto?: boolean;
  minimum: string;
  mode: "Personalizable" | "Listo para comprar" | "Proyecto a medida";
  time: string;
  service?: boolean;
  searchTerms?: string;
};

const products: Product[] = [
  {
    id: "mug-personalizado",
    searchTerms: "mugs taza tazas pocillo pocillos",
    name: "Mug personalizado",
    category: "Regalos y personalizados",
    description: "Personalízalo con una inicial, una ilustración, una foto o el logo de tu marca.",
    image: "/media/catalogo/mug-inicial.webp",
    imageAlt: "Mug blanco personalizado con una inicial",
    example: { image: "/media/catalogo/mug-ilustrado.webp", alt: "Mug personalizado con ilustración sobre fondo multicolor" },
    catalogPhoto: true,
    minimum: "Por unidad o en cantidad · a cotizar",
    mode: "Personalizable",
    time: "Por confirmar",
  },
  {
    id: "termo-personalizado",
    searchTerms: "termos botella botellas",
    name: "Termo personalizado",
    category: "Regalos y personalizados",
    description: "Termo metálico para personalizar con nombre o diseño. Consulta acabados disponibles.",
    image: "/media/catalogo/termo-metalico.webp",
    imageAlt: "Tres termos metálicos de referencia en negro, azul y plateado",
    catalogPhoto: true,
    minimum: "Por unidad o en cantidad · a cotizar",
    mode: "Personalizable",
    time: "Por confirmar",
  },
  {
    id: "camisetas-personalizadas",
    name: "Camisetas personalizadas",
    category: "Textil corporativo",
    description:
      "Diseños de alto impacto con estampado DTF o serigrafía para equipos, campañas y eventos.",
    image: "/media/projects/corporate-textile/creative-shirt.webp",
    minimum: "Desde 12 unidades",
    mode: "Personalizable",
    time: "5–8 días hábiles",
  },
  {
    id: "polos-corporativos",
    name: "Polos corporativos",
    category: "Textil corporativo",
    description:
      "Prendas para dotación comercial con bordado o estampado y acabados listos para uso diario.",
    image: "/media/projects/corporate-textile/finished-polos.webp",
    minimum: "Desde 12 unidades",
    mode: "Personalizable",
    time: "6–10 días hábiles",
  },
  {
    id: "chaquetas-corporativas",
    name: "Chaquetas para equipos",
    category: "Textil corporativo",
    description:
      "Chaquetas y cortavientos personalizados para fortalecer la presentación de tu equipo.",
    image: "/media/projects/corporate-textile/jacket-team.webp",
    minimum: "Desde 6 unidades",
    mode: "Personalizable",
    time: "8–12 días hábiles",
  },
  {
    id: "estuche-dos-esferos",
    name: "Estuche con dos esferos",
    category: "Regalos y personalizados",
    searchTerms: "boligrafo boligrafos bolígrafo bolígrafos lapicero lapiceros kit set",
    description: "Dos esferos de acabado negro en su estuche. Consulta opciones de personalización.",
    image: "/media/catalogo/estuche-esferos.webp",
    imageAlt: "Estuche negro abierto con dos esferos negros y detalles plateados",
    catalogPhoto: true,
    minimum: "Cantidad a cotizar",
    mode: "Personalizable",
    time: "Por confirmar",
  },
  {
    id: "bolsas-ecologicas",
    name: "Bolsas ecológicas",
    category: "Promocionales",
    description:
      "Bolsas reutilizables impresas con tu identidad para entregas, eventos y campañas de marca.",
    image: "/media/catalogo/bolsa-promocional.webp",
    imageAlt: "Bolsa promocional blanca con asas verdes y el logo de DIXOY",
    catalogPhoto: true,
    minimum: "Desde 50 unidades",
    mode: "Personalizable",
    time: "5–8 días hábiles",
  },
  {
    id: "lanyards",
    name: "Lanyards corporativos",
    category: "Promocionales",
    description:
      "Cordones de 2 cm personalizados para carnés, acreditaciones y equipos de trabajo.",
    image: "/media/projects/corporate-textile/lanyards.webp",
    minimum: "Desde 25 unidades",
    mode: "Personalizable",
    time: "5–7 días hábiles",
  },
  {
    id: "dotacion-integral",
    service: true,
    name: "Dotación integral de equipo",
    category: "Textil corporativo",
    description:
      "Combinamos prendas, técnicas y tallas en una sola propuesta para toda tu organización.",
    image: "/media/projects/corporate-textile/team-uniforms.webp",
    minimum: "Proyecto por tallaje",
    mode: "Proyecto a medida",
    time: "Según alcance",
  },
  {
    id: "estampado-produccion",
    service: true,
    name: "Producción de estampados",
    category: "Promocionales",
    description:
      "Producción por volumen para marcas, comunidades y colecciones con control de acabados.",
    image: "/media/projects/corporate-textile/creative-stack.webp",
    minimum: "Desde 24 unidades",
    mode: "Personalizable",
    time: "Según cantidad",
  },
  {
    id: "ambientacion-punto-venta",
    service: true,
    name: "Ambientación de punto de venta",
    category: "Imagen y espacios",
    description:
      "Diseño, producción e instalación de murales, señalización y elementos para transformar tu local.",
    image: "/media/projects/point-of-sale/boru-cover.webp",
    minimum: "Visita y levantamiento",
    mode: "Proyecto a medida",
    time: "Según alcance",
  },
];

const retailProducts = products.filter((product) => !product.service);
const services = products.filter((product) => product.service);
const spotlight = retailProducts.slice(0, 2);
const catalogPriority = ["estuche-dos-esferos", "bolsas-ecologicas"];
const catalogProducts = [
  ...catalogPriority.flatMap((id) => retailProducts.filter((product) => product.id === id)),
  ...retailProducts.filter((product) => !catalogPriority.includes(product.id) && !spotlight.includes(product)),
  ...spotlight,
];
const fold = (value: string) =>
  value.toLocaleLowerCase("es").normalize("NFD").replace(/[\u0300-\u036f]/g, "");

const categories: Category[] = [
  "Todos",
  "Regalos y personalizados",
  "Textil corporativo",
  "Promocionales",
];

const Arrow = ({ size = 18 }: { size?: number }) => (
  <svg
    aria-hidden="true"
    fill="none"
    height={size}
    viewBox="0 0 24 24"
    width={size}
  >
    <path
      d="M7 17 17 7M8 7h9v9"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
    />
  </svg>
);

const BagIcon = () => (
  <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
    <path d="M5 8h14l-1 12H6L5 8Z" />
    <path d="M9 9V6a3 3 0 0 1 6 0v3" />
  </svg>
);

const Chevron = () => (
  <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
    <path d="m9 6 6 6-6 6" />
  </svg>
);

function ProductVisual({ product, alternate = false }: { product: Product; alternate?: boolean }) {
  const example = alternate ? product.example : undefined;
  return (
    <Image
      alt={example?.alt || product.imageAlt || product.name}
      className={product.catalogPhoto ? styles.catalogPhoto : styles.productImage}
      fill
      sizes="(max-width: 1100px) 50vw, 33vw"
      src={example?.image || product.image}
      unoptimized
    />
  );
}

function ProductCard({ product, addProduct }: { product: Product; addProduct: (id: string) => void }) {
  const [alternate, setAlternate] = useState(false);
  return (
    <article
      className={styles.productCard}
    >
      <div className={product.catalogPhoto ? styles.catalogPhotoWrap : styles.productImageWrap}>
        <ProductVisual alternate={alternate} product={product} />
        <span
          className={`${styles.modeBadge} ${
            product.mode === "Proyecto a medida"
              ? styles.projectBadge
              : product.mode === "Listo para comprar"
                ? styles.directBadge
                : ""
          }`}
        >
          {product.mode}
        </span>
      </div>
      <div className={styles.productContent}>
        <span className={styles.productCategory}>{product.category}</span>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        {product.example && (
          <div aria-label={"Ejemplos de " + product.name} className={styles.exampleChoices} role="group">
            <button aria-pressed={!alternate} onClick={() => setAlternate(false)} type="button">Inicial</button>
            <button aria-pressed={alternate} onClick={() => setAlternate(true)} type="button">Ilustrado</button>
          </div>
        )}
        <dl>
          <div>
            <dt>Pedido</dt>
            <dd>{product.minimum}</dd>
          </div>
          <div>
            <dt>Entrega</dt>
            <dd>{product.time}</dd>
          </div>
        </dl>
        <button aria-label={product.mode === "Proyecto a medida" ? "Añadir a mi solicitud: " + product.name : "Agregar " + product.name + " al pedido"} onClick={() => addProduct(product.id)} type="button">
          {product.mode === "Proyecto a medida"
            ? "Añadir a mi solicitud"
            : "Agregar"}
          <Chevron />
        </button>
      </div>
    </article>
  );
}

export default function Storefront() {
  const [activeCategory, setActiveCategory] = useState<Category>("Todos");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [cartOpen, setCartOpen] = useState(false);

  const [query, setQuery] = useState("");
  const [catalogMode, setCatalogMode] = useState<CatalogMode>("Personalizables");
  const modeProducts = useMemo(
    () => catalogProducts.filter((product) =>
      catalogMode === "Personalizables" ? product.mode === "Personalizable" : product.mode === "Listo para comprar",
    ),
    [catalogMode],
  );
  const visibleProducts = useMemo(() => {
    const terms = fold(query.trim()).split(/\s+/).filter(Boolean);
    return modeProducts.filter((product) => {
      if (activeCategory !== "Todos" && activeCategory !== product.category) return false;
      const searchable = fold([product.name, product.category, product.description, product.searchTerms || ""].join(" "));
      return terms.every((term) => searchable.includes(term));
    });
  }, [activeCategory, query, modeProducts]);

  const cartItems = useMemo(
    () =>
      products
        .filter((product) => cart[product.id])
        .map((product) => ({ ...product, quantity: cart[product.id] })),
    [cart],
  );

  const cartCount = cartItems.reduce(
    (total, product) => total + product.quantity,
    0,
  );

  const whatsappMessage = [
    "Hola DIXOY, preparé esta solicitud desde la tienda:",
    "",
    ...cartItems.map(
      (product) =>
        `• ${product.quantity} × ${product.name} (${product.minimum})`,
    ),
    "",
    "Nombre:",
    "Empresa (si aplica):",
    "Ciudad:",
    "¿Tienes logo o diseño listo?:",
  ].join("\n");

  const whatsappLink = `https://wa.me/573118072144?text=${encodeURIComponent(
    whatsappMessage,
  )}`;

  useEffect(() => {
    if (!cartOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCartOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [cartOpen]);

  const addProduct = (productId: string) => {
    setCart((current) => ({
      ...current,
      [productId]: (current[productId] ?? 0) + 1,
    }));
    setCartOpen(true);
  };

  const changeQuantity = (productId: string, amount: number) => {
    setCart((current) => {
      const nextQuantity = (current[productId] ?? 0) + amount;
      const nextCart = { ...current };

      if (nextQuantity <= 0) {
        delete nextCart[productId];
      } else {
        nextCart[productId] = nextQuantity;
      }

      return nextCart;
    });
  };

  return (
    <main className={styles.storePage}>
      <header className={styles.header}>
        <Link aria-label="Volver al inicio de DIXOY" className={styles.logo} href="/">
          <Image
            alt="DIXOY"
            height={255}
            priority
            src="/logos/logo-dixoy-horizontal.svg"
            unoptimized
            width={986}
          />
        </Link>

        <nav aria-label="Navegación de la tienda" className={styles.navigation}>
          <a href="#catalogo">Productos</a>
          <a href="#como-funciona">Cómo funciona</a>
          <Link href="/#contacto">Contacto</Link>
        </nav>

        <button
          aria-expanded={cartOpen}
          className={styles.cartButton}
          onClick={() => setCartOpen(true)}
          type="button"
        >
          <span className={styles.cartIcon}>
            <BagIcon />
          </span>
          <span>Mi pedido</span>
          <strong aria-live="polite">{cartCount}</strong>
        </button>
      </header>

      <section aria-labelledby="tienda-titulo" className={styles.shopIntro}>
        <div className={styles.shopInner}>
          <p className={styles.eyebrow}><span />Tienda DIXOY</p>
          <h1 id="tienda-titulo">Personalizados para regalar <em>y para tu empresa.</em></h1>
          <div aria-label="Productos destacados" className={styles.spotlight}>
            {spotlight.map((product) => (
              <article className={styles.spotlightCard} key={product.id}>
                <div className={styles.spotlightImage}>
                  <ProductVisual product={product} />
                </div>
                <div className={styles.spotlightCopy}>
                  <h2>{product.name}</h2>
                  <p>Por unidad o en cantidad</p>
                  <button aria-label={"Agregar " + product.name + " al pedido"} onClick={() => addProduct(product.id)} type="button">
                    Agregar <Chevron />
                  </button>
                </div>
              </article>
            ))}
          </div>
          <div className={styles.shopActions}>
            <a className={styles.primaryButton} href="#catalogo">Explorar productos <Arrow size={15} /></a>
            <a className={styles.secondaryButton} href="#como-funciona">Cómo comprar</a>
          </div>
        </div>
      </section>

      <section aria-labelledby="productos-titulo" className={styles.catalog} id="catalogo">
        <div className={styles.catalogHeading} id="regalos">
          <h2 id="productos-titulo">Productos</h2>
          {catalogMode === "Personalizables" && <p className={styles.catalogNote}>Por encargo · Fotos de referencia</p>}
        </div>
        <div aria-label="Tipo de producto" className={styles.filters} role="group">
          {catalogModes.map((mode) => (
            <button
              aria-pressed={catalogMode === mode}
              className={catalogMode === mode ? styles.activeFilter : ""}
              key={mode}
              onClick={() => { setCatalogMode(mode); setQuery(""); setActiveCategory("Todos"); }}
              type="button"
            >
              {mode}
            </button>
          ))}
        </div>
        {modeProducts.length ? (
          <>
        <label className={styles.catalogSearch}>
          <span>Buscar en el catálogo</span>
          <input onChange={(event) => setQuery(event.target.value)} placeholder="Ej. mugs, termos o camisetas" type="search" value={query} />
        </label>
        <div aria-label="Filtrar productos por categoría" className={styles.filters} role="group">
          {categories.map((category) => (
            <button
              aria-pressed={activeCategory === category}
              className={activeCategory === category ? styles.activeFilter : ""}
              key={category}
              onClick={() => setActiveCategory(category)}
              type="button"
            >
              {category}
            </button>
          ))}
        </div>
        {visibleProducts.length ? (
          <div className={styles.productGrid}>
            {visibleProducts.map((product) => <ProductCard addProduct={addProduct} key={product.id} product={product} />)}
          </div>
        ) : (
          <div className={styles.noResults}>
            <p role="status">No encontramos productos con esa búsqueda.</p>
            <button className={styles.secondaryButton} onClick={() => { setQuery(""); setActiveCategory("Todos"); }} type="button">
              Ver todos los productos
            </button>
          </div>
        )}
          </>
        ) : (
          <div className={styles.noResults}>
            <p role="status">Por ahora no hay productos listos para comprar sin personalización.</p>
            <button className={styles.secondaryButton} onClick={() => setCatalogMode("Personalizables")} type="button">
              Ver productos personalizables
            </button>
          </div>
        )}
      </section>

      <section className={styles.process} id="como-funciona">
        <div className={styles.processIntro}>
          <p className={styles.sectionKicker}>Comprar sin complicaciones</p>
          <h2>
            Un pedido claro, incluso cuando es <span>personalizado.</span>
          </h2>
          <p>
            El carrito organiza tu solicitud. Antes de producir confirmamos
            cantidades, acabados, arte final, precio y fecha de entrega.
          </p>
        </div>

        <ol className={styles.processSteps}>
          <li>
            <span>01</span>
            <div>
              <strong>Elige</strong>
              <p>Agrega productos o proyectos a tu pedido.</p>
            </div>
          </li>
          <li>
            <span>02</span>
            <div>
              <strong>Personaliza</strong>
              <p>Comparte cantidades, colores y tu identidad visual.</p>
            </div>
          </li>
          <li>
            <span>03</span>
            <div>
              <strong>Confirma</strong>
              <p>Recibe el valor final, tiempos y especificaciones.</p>
            </div>
          </li>
          <li>
            <span>04</span>
            <div>
              <strong>Recibe</strong>
              <p>Producimos y coordinamos entrega o instalación.</p>
            </div>
          </li>
        </ol>
      </section>

      <section aria-labelledby="servicios-titulo" className={styles.services}>
        <div className={styles.catalogHeading}>
          <div>
            <p className={styles.sectionKicker}>Soluciones a medida</p>
            <h2 id="servicios-titulo">Servicios para tu empresa</h2>
          </div>
          <p>Dotación, estampado de producción y ambientación de espacios para equipos y marcas.</p>
        </div>
        <div className={styles.productGrid}>
          {services.map((product) => <ProductCard addProduct={addProduct} key={product.id} product={product} />)}
        </div>
      </section>
      <section className={styles.customCta}>
        <div>
          <p className={styles.sectionKicker}>¿No encuentras lo que buscas?</p>
          <h2>También desarrollamos productos desde cero.</h2>
          <p>
            Cuéntanos la idea, el uso, la cantidad y la fecha. Integramos diseño,
            producción y entrega en una sola propuesta.
          </p>
        </div>
        <a
          href="https://wa.me/573118072144?text=Hola%20DIXOY%2C%20quiero%20desarrollar%20un%20producto%20a%20medida."
          rel="noopener noreferrer"
          target="_blank"
        >
          Crear una solución a medida
          <Arrow />
        </a>
      </section>

      <footer className={styles.footer}>
        <Link aria-label="DIXOY, página principal" className={styles.logo} href="/">
          <Image
            alt="DIXOY"
            height={255}
            src="/logos/logo-dixoy-horizontal.svg"
            unoptimized
            width={986}
          />
        </Link>
        <p>Productos personalizados para personas, equipos y empresas.</p>
        <div>
          <Link href="/">Inicio</Link>
          <a href="#catalogo">Productos</a>
          <Link href="/#contacto">Contacto</Link>
        </div>
      </footer>

      {cartOpen && (
        <div
          aria-label="Resumen del pedido"
          aria-modal="true"
          className={styles.cartOverlay}
          role="dialog"
        >
          <button
            aria-label="Cerrar pedido"
            className={styles.cartBackdrop}
            onClick={() => setCartOpen(false)}
            type="button"
          />
          <aside className={styles.cartPanel}>
            <div className={styles.cartHeader}>
              <div>
                <span>Tu selección</span>
                <h2>Mi pedido</h2>
              </div>
              <button
                aria-label="Cerrar pedido"
                className={styles.closeButton}
                onClick={() => setCartOpen(false)}
                type="button"
              >
                <span />
                <span />
              </button>
            </div>

            {cartItems.length ? (
              <>
                <div className={styles.cartItems}>
                  {cartItems.map((product) => (
                    <article className={styles.cartItem} key={product.id}>
                      <div className={styles.cartThumb}>
                        <Image alt="" fill sizes="72px" src={product.image} unoptimized />
                      </div>
                      <div className={styles.cartItemCopy}>
                        <span>{product.mode}</span>
                        <strong>{product.name}</strong>
                        <small>{product.minimum}</small>
                      </div>
                      <div
                        aria-label={`Cantidad de ${product.name}`}
                        className={styles.quantity}
                      >
                        <button
                          aria-label={`Quitar una unidad de ${product.name}`}
                          onClick={() => changeQuantity(product.id, -1)}
                          type="button"
                        >
                          −
                        </button>
                        <span>{product.quantity}</span>
                        <button
                          aria-label={`Agregar una unidad de ${product.name}`}
                          onClick={() => changeQuantity(product.id, 1)}
                          type="button"
                        >
                          +
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
                <div className={styles.cartSummary}>
                  <div>
                    <span>Productos seleccionados</span>
                    <strong>{cartCount}</strong>
                  </div>
                  <p>
                    El valor final se confirma según cantidades, técnica,
                    personalización y entrega.
                  </p>
                  <a
                    href={whatsappLink}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Continuar por WhatsApp
                    <Arrow />
                  </a>
                  <small>
                    Un asesor revisará tu solicitud antes de iniciar producción.
                  </small>
                </div>
              </>
            ) : (
              <div className={styles.emptyCart}>
                <span className={styles.emptyCartIcon}>
                  <BagIcon />
                </span>
                <h3>Tu pedido está vacío</h3>
                <p>
                  Explora el catálogo y agrega los productos que quieras
                  personalizar o cotizar.
                </p>
                <button onClick={() => setCartOpen(false)} type="button">
                  Ver productos
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </main>
  );
}
