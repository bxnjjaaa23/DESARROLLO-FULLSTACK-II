let usuarioRegistrado = null;

function validarRegistro(form) {
  let nombre = form.nombre.value;
  let email = form.email.value;
  let edad = form.edad.value;
  let password = form.password.value;
  let preferencias = form.preferencias.value;

  if (nombre === "" || email === "" || edad === "" || password === "") {
    alert("Todos los campos son obligatorios");
    return false;
  }

  if (edad < 18) {
    alert("Debes tener al menos 18 años para registrarte");
    return false;
  }

  if (password.length < 6) {
    alert("La contraseña debe tener al menos 6 caracteres");
    return false;
  }

  if(preferencias.length <3){
    alert("Debe ingresar una preferencia mayor a 3 caracteres");
    return false;
  }

  usuarioRegistrado = {
    nombre: nombre,
    email: email,
    password: password,
    edad: edad,
    preferencias: preferencias
  };

  if (email.endsWith("@duocuc.cl")) {
    alert("✅ Registro exitoso. Tienes 20% de descuento de por vida 🎉");
  } else {
    alert("✅ Registro exitoso");
  }

  return false;
}

function validarLogin(form) {
  let email = form.loginEmail.value;
  let password = form.loginPassword.value;

  if (!usuarioRegistrado) {
    alert("Primero debes registrarte.");
    return false;
  }

  if (email === usuarioRegistrado.email && password === usuarioRegistrado.password) {
    location.href = `perfil.html?nombre=${encodeURIComponent(usuarioRegistrado.nombre)}&email=${encodeURIComponent(usuarioRegistrado.email)}&edad=${encodeURIComponent(usuarioRegistrado.edad)}&preferencias=${encodeURIComponent(usuarioRegistrado.preferencias)}`;
  } else {
    alert("Correo o contraseña incorrectos.");
  }

  return false;
}
