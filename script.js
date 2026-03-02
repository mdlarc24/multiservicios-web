document.getElementById("year").textContent = new Date().getFullYear();

// Menú móvil
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("nav--open");
});

// Formulario -> abre WhatsApp con el mensaje listo
function handleForm(e){
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const msg = document.getElementById("msg").value.trim();

  const text = encodeURIComponent(
    Hola, soy ${name}. Mi teléfono es ${phone}. Necesito: ${msg}
  );

  const url = https://wa.me/584143128258?text=${text};
  window.open(url, "_blank");

  return false;
}