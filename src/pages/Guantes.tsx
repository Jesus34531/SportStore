import './Products.css'

// ── TIPOS ──────────────────────────────────────────────────────────────────
interface Guante {
  id: number
  nombre: string
  descripcion: string
  precio: number
  precioOriginal?: number
  imagen?: string   // ruta: "/img/guantes/guante1.jpg"
  badge?: string    // "Nuevo" | "Oferta" | "Popular"
  tallas?: string[]
}

// ── DATOS ─── Reemplaza con tus productos reales ───────────────────────────
const guantes: Guante[] = [
  {
    id: 1,
    nombre: 'Guante Pro Combat X1',
    descripcion: 'Cuero genuino, relleno de espuma de alta densidad. Ideal para sparring y competencia. Disponible en varios colores.',
    precio: 850,
    precioOriginal: 1100,
    badge: 'Oferta',
    tallas: ['10oz', '12oz', '14oz', '16oz'],
  },
  {
    id: 2,
    nombre: 'Guante MMA Fighter',
    descripcion: 'Diseño abierto para agarre. Material resistente, costuras reforzadas. Perfecto para entrenamiento de MMA y grappling.',
    precio: 620,
    badge: 'Popular',
    tallas: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 3,
    nombre: 'Guante Entrenamiento Elite',
    descripcion: 'Cuero sintético de alta calidad. Cierre de velcro ajustable. Excelente soporte de muñeca para sesiones largas.',
    precio: 490,
    tallas: ['10oz', '12oz', '14oz'],
  },
  {
    id: 4,
    nombre: 'Guante Competencia Pro',
    descripcion: 'Homologado para competencia oficial. Protección máxima. Confeccionado con materiales premium certificados.',
    precio: 1200,
    precioOriginal: 1400,
    badge: 'Nuevo',
    tallas: ['10oz', '12oz'],
  },
  {
    id: 5,
    nombre: 'Guante Niño Junior',
    descripcion: 'Diseñado especialmente para jóvenes deportistas. Ligero, cómodo y con excelente protección. Edades 6-14 años.',
    precio: 320,
    tallas: ['4oz', '6oz', '8oz'],
  },
  {
    id: 6,
    nombre: 'Guante Saco Power Bag',
    descripcion: 'Especial para entrenamiento con saco. Relleno extra grueso en los nudillos. Durabilidad extrema garantizada.',
    precio: 550,
    badge: 'Popular',
    tallas: ['12oz', '14oz', '16oz'],
  },
]

// ── COMPONENTE ────────────────────────────────────────────────────────────
export default function Guantes() {
  return (
    <div>
      {/* Banner */}
      <div className="page-banner">
        <h1 className="section-title">🥊 <span>Guantes</span></h1>
        <p>Protección y potencia en cada golpe — encuentra tu par ideal</p>
      </div>

      <div className="page-wrapper">
        {/* Filtros — puedes agregar lógica de filtrado aquí */}
        <div className="filter-bar">
          <span className="filter-label">Filtrar por:</span>
          <button className="filter-btn active">Todos</button>
          <button className="filter-btn">Boxeo</button>
          <button className="filter-btn">MMA</button>
          <button className="filter-btn">Junior</button>
          <button className="filter-btn">Saco</button>
        </div>

        {/* Grid de productos */}
        <div className="product-grid">
          {guantes.map(g => (
            <div key={g.id} className="product-card">
              {/* Imagen */}
              <div className="product-img-wrap">
                {g.imagen
                  ? <img src={g.imagen} alt={g.nombre} loading="lazy" />
                  : (
                    <div className="product-img-placeholder">
                      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <rect x="3" y="3" width="18" height="18" rx="2"/>
                        <circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>
                      </svg>
                      <span>FOTO DEL PRODUCTO</span>
                    </div>
                  )
                }
                {g.badge && <span className="product-badge">{g.badge}</span>}
              </div>

              {/* Info */}
              <div className="product-body">
                <h3 className="product-name">{g.nombre}</h3>
                <p className="product-desc">{g.descripcion}</p>

                {/* Tallas */}
                {g.tallas && (
                  <div className="product-sizes">
                    <span className="sizes-label">Tallas:</span>
                    <div className="sizes-row">
                      {g.tallas.map(t => (
                        <button key={t} className="size-btn">{t}</button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="product-footer">
                  <div className="price-wrap">
                    {g.precioOriginal && (
                      <span className="price-original-sm">${g.precioOriginal.toLocaleString()}</span>
                    )}
                    <span className="product-price">${g.precio.toLocaleString()}</span>
                  </div>
                  <button className="btn-buy">Agregar 🛒</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}