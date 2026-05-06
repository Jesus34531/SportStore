import './Home.css'

export default function Home() {
  return (
    <div className="home">

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-bg-effects">
          <div className="hero-circle c1" />
          <div className="hero-circle c2" />
          <div className="hero-grid" />
        </div>
        <div className="hero-content">
          <span className="hero-eyebrow">Colección 2025</span>
          <h1 className="hero-title">
            EL EQUIPO<br />
            DEL <span>CAMPEÓN</span>
          </h1>
          <p className="hero-sub">
            Guantes, camisolas y accesorios de combate para atletas que no aceptan la mediocridad.
          </p>
          <div className="hero-actions">
            <button className="btn-primary">Ver Catálogo</button>
            <button className="btn-ghost">Conocer Más</button>
          </div>
        </div>
        <div className="hero-badge">
          <span className="badge-number">100%</span>
          <span className="badge-text">Calidad<br/>Garantizada</span>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="stats-bar">
        <div className="stats-inner">
          {[
            { num: '+500', label: 'Productos' },
            { num: '+2K', label: 'Clientes' },
            { num: '5★', label: 'Calificación' },
            { num: '24h', label: 'Envío Express' },
          ].map(s => (
            <div key={s.label} className="stat-item">
              <span className="stat-num">{s.num}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── NOTICIAS ── */}
      <section className="section">
        <div className="page-wrapper">
          <h2 className="section-title">Últimas <span>Noticias</span></h2>
          <p className="section-sub">Mantente al día con lo mejor del mundo del combate</p>

          <div className="news-grid">
            {/* NOTICIA 1 — reemplaza con tu contenido */}
            <article className="news-card news-featured">
              <div className="news-img-wrap">
                {/* <img src="/img/noticia1.jpg" alt="Noticia 1" /> */}
                <div className="news-img-placeholder">
                  <span>📰</span>
                  <span>IMAGEN NOTICIA DESTACADA</span>
                </div>
                <span className="news-category">Destacado</span>
              </div>
              <div className="news-body">
                <time className="news-date">Mayo 2025</time>
                {/* Reemplaza el título y texto con tu noticia real */}
                <h3 className="news-title">Título de la noticia principal aquí</h3>
                <p className="news-excerpt">
                  Descripción breve de la noticia. Agrega aquí el texto que quieras comunicar a tus clientes sobre novedades, eventos, lanzamientos u otras noticias relevantes.
                </p>
                <button className="btn-ghost-sm">Leer más →</button>
              </div>
            </article>

            {/* NOTICIA 2 */}
            <article className="news-card">
              <div className="news-img-wrap">
                <div className="news-img-placeholder">
                  <span>📰</span>
                  <span>IMAGEN NOTICIA</span>
                </div>
                <span className="news-category">Evento</span>
              </div>
              <div className="news-body">
                <time className="news-date">Abril 2025</time>
                <h3 className="news-title">Título de segunda noticia</h3>
                <p className="news-excerpt">Breve descripción de esta noticia o evento próximo.</p>
                <button className="btn-ghost-sm">Leer más →</button>
              </div>
            </article>

            {/* NOTICIA 3 */}
            <article className="news-card">
              <div className="news-img-wrap">
                <div className="news-img-placeholder">
                  <span>📰</span>
                  <span>IMAGEN NOTICIA</span>
                </div>
                <span className="news-category">Tips</span>
              </div>
              <div className="news-body">
                <time className="news-date">Abril 2025</time>
                <h3 className="news-title">Título de tercera noticia</h3>
                <p className="news-excerpt">Breve descripción de este artículo o consejo para atletas.</p>
                <button className="btn-ghost-sm">Leer más →</button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ── OFERTAS ── */}
      <section className="section section-dark">
        <div className="page-wrapper">
          <h2 className="section-title">Ofertas <span>Especiales</span></h2>
          <p className="section-sub">Aprovecha nuestros precios de temporada — tiempo limitado</p>

          <div className="offers-grid">
            {/* OFERTA 1 */}
            <div className="offer-card offer-big">
              <div className="offer-img-wrap">
                <div className="offer-img-placeholder">
                  <span>🥊</span>
                  <span>IMAGEN PRODUCTO OFERTA</span>
                </div>
                <div className="offer-discount">-30%</div>
              </div>
              <div className="offer-body">
                {/* Reemplaza con nombre, precio original y precio en oferta */}
                <span className="offer-tag">Oferta del mes</span>
                <h3 className="offer-name">Nombre del producto en oferta</h3>
                <div className="offer-prices">
                  <span className="price-original">$XXX.00</span>
                  <span className="price-offer">$XXX.00</span>
                </div>
                <button className="btn-primary">Aprovechar oferta</button>
              </div>
            </div>

            {/* OFERTA 2 */}
            <div className="offer-card">
              <div className="offer-img-wrap">
                <div className="offer-img-placeholder">
                  <span>👕</span>
                  <span>IMAGEN PRODUCTO</span>
                </div>
                <div className="offer-discount">-20%</div>
              </div>
              <div className="offer-body">
                <span className="offer-tag">Liquidación</span>
                <h3 className="offer-name">Nombre producto 2</h3>
                <div className="offer-prices">
                  <span className="price-original">$XXX.00</span>
                  <span className="price-offer">$XXX.00</span>
                </div>
                <button className="btn-primary">Comprar ahora</button>
              </div>
            </div>

            {/* OFERTA 3 */}
            <div className="offer-card">
              <div className="offer-img-wrap">
                <div className="offer-img-placeholder">
                  <span>🏋️</span>
                  <span>IMAGEN PRODUCTO</span>
                </div>
                <div className="offer-discount">-15%</div>
              </div>
              <div className="offer-body">
                <span className="offer-tag">Descuento especial</span>
                <h3 className="offer-name">Nombre producto 3</h3>
                <div className="offer-prices">
                  <span className="price-original">$XXX.00</span>
                  <span className="price-offer">$XXX.00</span>
                </div>
                <button className="btn-primary">Comprar ahora</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── BANNER PROMO ── */}
      <section className="promo-banner">
        <div className="promo-content">
          <h2>¿Listo para entrenar como campeón?</h2>
          <p>Envío gratis en compras mayores a $999 MXN · Pagos a meses sin intereses</p>
          <button className="btn-primary">Ver toda la tienda</button>
        </div>
      </section>

      {/* ── TESTIMONIOS ── */}
      <section className="section">
        <div className="page-wrapper">
          <h2 className="section-title">Lo que dicen <span>nuestros clientes</span></h2>

          <div className="testimonials-grid">
            {/* Reemplaza con testimonios reales */}
            {[
              { name: 'Carlos M.', role: 'Boxeador amateur', text: 'Los guantes son increíbles, resistentes y muy cómodos. Los mejores que he tenido.' },
              { name: 'Sofía R.', role: 'Atleta MMA', text: 'La camisola de entrenamiento es perfecta, transpirable y de excelente calidad.' },
              { name: 'Luis T.', role: 'Entrenador', text: 'Siempre recomiendo FightZone a mis alumnos. Calidad garantizada y buen precio.' },
            ].map(t => (
              <div key={t.name} className="testimonial-card">
                <div className="testimonial-stars">★★★★★</div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <div className="author-avatar">{t.name[0]}</div>
                  <div>
                    <span className="author-name">{t.name}</span>
                    <span className="author-role">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}