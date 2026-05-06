import './Products.css'

interface Producto {
  id: number
  categoria: string
  nombre: string
  descripcion: string
  precio: number
  precioOriginal?: number
  imagen?: string
  badge?: string
  emoji: string
}

// ── DATOS ─── Reemplaza con tus productos reales ───────────────────────────
const productos: Producto[] = [
  {
    id: 1,
    categoria: 'Protección',
    emoji: '🦷',
    nombre: 'Protector Bucal Pro',
    descripcion: 'Material termoplástico de alta calidad. Se adapta a la dentadura perfectamente. Con estuche ventilado incluido.',
    precio: 180,
    badge: 'Popular',
  },
  {
    id: 2,
    categoria: 'Protección',
    emoji: '🛡️',
    nombre: 'Casco Sparring Elite',
    descripcion: 'Espuma de alta densidad. Cuero genuino. Protección lateral, frontal y mandibular. Cierre ajustable.',
    precio: 950,
    precioOriginal: 1200,
    badge: 'Oferta',
  },
  {
    id: 3,
    categoria: 'Protección',
    emoji: '🦺',
    nombre: 'Peto / Chaleco Protector',
    descripcion: 'Protección corporal completa para sparring. Espuma de alta absorción de impacto. Ajuste ergonómico.',
    precio: 780,
  },
  {
    id: 4,
    categoria: 'Entrenamiento',
    emoji: '🎯',
    nombre: 'Mitt / Pao de Entrenamiento',
    descripcion: 'Par de mitts para entrenador. Cuero resistente, interior acolchado. Cierre de velcro ajustable.',
    precio: 520,
    badge: 'Popular',
  },
  {
    id: 5,
    categoria: 'Entrenamiento',
    emoji: '👊',
    nombre: 'Saco de Boxeo Relleno 80cm',
    descripcion: 'Lona de alta resistencia, relleno de hule espuma y textil. Incluye cadena y mosquetón de colgado.',
    precio: 1800,
    precioOriginal: 2200,
    badge: 'Oferta',
  },
  {
    id: 6,
    categoria: 'Entrenamiento',
    emoji: '🪢',
    nombre: 'Cuerda para Saltar Speed Pro',
    descripcion: 'Cable de acero recubierto. Mangos de aluminio con rodamientos. Ajustable para cualquier estatura.',
    precio: 220,
    badge: 'Nuevo',
  },
  {
    id: 7,
    categoria: 'Accesorios',
    emoji: '🩹',
    nombre: 'Vendas Boxeo 4.5m (par)',
    descripcion: 'Algodón elástico transpirable. 4.5 metros de largo. Velcro de alta fijación. Pack de 2 pares.',
    precio: 120,
  },
  {
    id: 8,
    categoria: 'Accesorios',
    emoji: '⏱️',
    nombre: 'Timer Digital Boxeo',
    descripcion: 'Temporizador de rounds programable. Display LED grande. Bocina de alta potencia. Fácil de usar.',
    precio: 450,
    badge: 'Nuevo',
  },
  {
    id: 9,
    categoria: 'Shorts',
    emoji: '🩳',
    nombre: 'Short Muay Thai Premium',
    descripcion: 'Satín de alta calidad. Corte amplio para patadas. Bordado artesanal. Disponible en varios diseños.',
    precio: 380,
    precioOriginal: 480,
    badge: 'Oferta',
  },
]

const categorias = ['Todos', ...Array.from(new Set(productos.map(p => p.categoria)))]

export default function Otros() {
  return (
    <div>
      <div className="page-banner">
        <h1 className="section-title">🏋️ <span>Otros Artículos</span></h1>
        <p>Todo lo que necesitas para entrenar y competir al máximo nivel</p>
      </div>

      <div className="page-wrapper">
        {/* Filtros por categoría */}
        <div className="filter-bar">
          <span className="filter-label">Categoría:</span>
          {categorias.map(cat => (
            <button key={cat} className={`filter-btn ${cat === 'Todos' ? 'active' : ''}`}>
              {cat}
            </button>
          ))}
        </div>

        {/* Badges de categoría */}
        <div className="category-legend">
          {categorias.filter(c => c !== 'Todos').map(cat => (
            <span key={cat} className="cat-badge">{cat}</span>
          ))}
        </div>

        <div className="product-grid">
          {productos.map(p => (
            <div key={p.id} className="product-card">
              <div className="product-img-wrap">
                {p.imagen
                  ? <img src={p.imagen} alt={p.nombre} loading="lazy" />
                  : (
                    <div className="product-img-placeholder">
                      <span style={{ fontSize: '3rem' }}>{p.emoji}</span>
                      <span>FOTO DEL PRODUCTO</span>
                    </div>
                  )
                }
                {p.badge && <span className="product-badge">{p.badge}</span>}
                <span className="product-cat-tag">{p.categoria}</span>
              </div>

              <div className="product-body">
                <h3 className="product-name">{p.nombre}</h3>
                <p className="product-desc">{p.descripcion}</p>

                <div className="product-footer">
                  <div className="price-wrap">
                    {p.precioOriginal && (
                      <span className="price-original-sm">${p.precioOriginal.toLocaleString()}</span>
                    )}
                    <span className="product-price">${p.precio.toLocaleString()}</span>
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