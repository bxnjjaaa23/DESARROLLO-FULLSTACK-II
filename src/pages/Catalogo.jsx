const MOCK = [
  { id: 1, name: 'Producto A', price: 9900, img: '/img/prod-a.jpg' },
  { id: 2, name: 'Producto B', price: 12900, img: '/img/prod-b.jpg' },
  { id: 3, name: 'Producto C', price: 15900, img: '/img/prod-c.jpg' },
]
export default function Catalogo() {
  return (
    <>
      <h2 className="mb-3">Catálogo</h2>
      <div className="row g-3">
        {MOCK.map(p => (
          <div key={p.id} className="col-12 col-sm-6 col-md-4">
            <div className="card h-100">
              <img src={p.img} className="card-img-top" alt={p.name}/>
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{p.name}</h5>
                <p className="text-muted mb-2">${(p.price/100).toFixed(2)}</p>
                <button className="btn btn-primary mt-auto">Agregar</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
