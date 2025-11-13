let params = new URLSearchParams(location.search);
let nombre = params.get("nombre");
let email = params.get("email");
let edad = params.get("edad");
let preferencias = params.get("preferencias");
let direccion = params.get("direccion");


if (nombre && email) {
    document.body.innerHTML += `
      <div class="perfil-card">
        <h3>Bienvenido, ${nombre}</h3>
        <p>📧 Correo: ${email}</p>
        <p>🎂 Edad: ${edad}</p>
        <p>🏠 Dirección: ${direccion ? direccion : "No registrada"}</p>

        <h4>Historial de Compras</h4>
        <ul>
          <li> "No registra compras" </li>
        </ul>

        <h4>Preferencias</h4>
        <ul>
            <li>${preferencias}</li>
        </ul>

        <button onclick="location.href='login.html'">Cerrar Sesión</button>
      </div>
    `;
} else {
    document.body.innerHTML += `
      <div class="perfil-card">
        <p>No has iniciado sesión.</p>
        <button onclick="location.href='login.html'">Volver al Login</button>
      </div>
    `;
}
