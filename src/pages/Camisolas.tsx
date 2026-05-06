import './Products.css'

interface Camisola {
  id: number
  nombre: string
  descripcion: string
  precio: number
  precioOriginal?: number
  imagen?: string
  badge?: string
  tallas?: string[]
  colores?: string[]
}

// ── DATOS ─── Reemplaza con tus productos reales ───────────────────────────
const camisolas: Camisola[] = [
  {
    id: 1,
    nombre: 'Camisola Dry-Fit Pro',
    descripcion: 'Tela técnica de secado rápido. Costuras planas que evitan rozaduras. Ideal para entrenos intensos de boxeo y artes marciales.',
    precio: 420,
    precioOriginal: 550,
    badge: 'Oferta',
    tallas: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colores: ['Negro', 'Rojo', 'Gris'],
  },
  {
    id: 2,
    nombre: 'Camisola Competencia Championship',
    descripcion: 'Satín de alta calidad, sublimación full color. Personalizable con nombre y número. Para competencias oficiales.',
    precio: 680,
    badge: 'Popular',
    tallas: ['XS', 'S', 'M', 'L', 'XL'],
    colores: ['Negro/Rojo', 'Rojo/Negro', 'Blanco/Rojo'],
  },
  {
    id: 3,
    nombre: 'Camisola Rash Guard Compresión',
    descripcion: 'Compresión muscular para mejor rendimiento. Protección UV. Perfecta para grappling, BJJ y MMA.',
    precio: 580,
    tallas: ['S', 'M', 'L', 'XL', 'XXL'],
    colores: ['Negro', 'Rojo'],
  },
  {
    id: 4,
    nombre: 'Camisola Sin Mangas Tank Pro',
    descripcion: 'Amplio rango de movimiento. Tejido transpirable. Perfecta para entrenamientos de calor o en el gym.',
    precio: 290,
    badge: 'Nuevo',
    tallas: ['S', 'M', 'L', 'XL'],
    colores: ['Negro', 'Rojo', 'Gris Oscuro'],
  },
  {
    id: 5,
    nombre: 'Camisola Junior Fighter',
    descripcion: 'Para los pequeños guerreros. Tela suave y resistente. Diseños llamativos especiales para niños y jóvenes.',
    precio: 220,
    tallas: ['4', '6', '8', '10', '12', '14'],
    colores: ['Rojo', 'Negro'],
  },
  {
    id: 6,
    nombre: 'Set Entrenamiento (Camisola + Short)',
    descripcion: 'Combo completo para el entrenamiento. Camisola Dry-Fit más short a juego. Ahorra comprando el set completo.',
    precio: 750,
    precioOriginal: 900,
    badge: 'Oferta',
    tallas: ['S', 'M', 'L', 'XL'],
    colores: ['Negro/Rojo'],
  },
]

export default function Camisolas() {
  return (
    <div>
      <div className="page-banner">
        <h1 className="section-title">👕 <span>Camisolas</span></h1>
        <p>Viste como campeón — rendimiento y estilo en cada sesión</p>
      </div>

      <div className="page-wrapper">
        <div className="filter-bar">
          <span className="filter-label">Filtrar por:</span>
          <button className="filter-btn active">Todas</button>
          <button className="filter-btn">Entrenamiento</button>
          <button className="filter-btn">Competencia</button>
          <button className="filter-btn">Compresión</button>
          <button className="filter-btn">Junior</button>
        </div>

        <div className="product-grid">
          {camisolas.map(c => (
            <div key={c.id} className="product-card">
              <div className="product-img-wrap">
                {c.imagen
                  ? <img src={c.imagen} alt={c.nombre} loading="lazy" />
                  : (
                    <div className="product-img-placeholder">
                      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.57a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.57a2 2 0 0 0-1.34-2.23z"/>
                      </svg>
                      <span>FOTO DEL PRODUCTO</span>
                    </div>
                  )
                }
                {c.badge && <span className="product-badge">{c.badge}</span>}
              </div>

              <div className="product-body">
                <h3 className="product-name">{c.nombre}</h3>
                <p className="product-desc">{c.descripcion}</p>

                {c.colores && (
                  <div className="product-colors">
                    <span className="sizes-label">Colores: </span>
                    <span className="colors-text">{c.colores.join(' · ')}</span>
                  </div>
                )}

                {c.tallas && (
                  <div className="product-sizes">
                    <span className="sizes-label">Tallas:</span>
                    <div className="sizes-row">
                      {c.tallas.map(t => (
                        <button key={t} className="size-btn">{t}</button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="product-footer">
                  <div className="price-wrap">
                    {c.precioOriginal && (
                      <span className="price-original-sm">${c.precioOriginal.toLocaleString()}</span>
                    )}
                    <span className="product-price">${c.precio.toLocaleString()}</span>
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