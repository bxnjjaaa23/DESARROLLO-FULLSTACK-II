const botones = document.querySelectorAll('.btn-agregar');
const listaCarrito = document.getElementById('lista-carrito');
const totalElemento = document.getElementById('total');

let totalCompra = 0;


botones.forEach(boton => {
  boton.addEventListener('click', () => {
    const nombre = boton.dataset.nombre;
    const precio = parseInt(boton.dataset.precio);


    const item = document.createElement('li');
    item.innerHTML = `${nombre} - $${precio.toLocaleString('es-CL')} CLP 
      <button class="eliminar">X</button>`;

    
    item.querySelector('.eliminar').addEventListener('click', () => {
      
      totalCompra -= precio;
      totalElemento.textContent = `Total: $${totalCompra.toLocaleString('es-CL')} CLP`;
      
      listaCarrito.removeChild(item);
    });

    
    listaCarrito.appendChild(item);

    
    totalCompra += precio;
    totalElemento.textContent = `Total: $${totalCompra.toLocaleString('es-CL')} CLP`;
  });
});
