const textarea = document.getElementById("type-scam");
const muro = document.getElementById("muro");
const boton = document.getElementById("make-scam");

// 1. Al cargar la página: si hay scams guardados, los restaura en el muro
if (localStorage.getItem("instascam_feed")) {
  muro.innerHTML = localStorage.getItem("instascam_feed");
}

// 2. Al publicar un scam nuevo:
boton.addEventListener("click", () => {
  const text = textarea.value.trim();
  if (text === "") return;

  const user = localStorage.getItem("instascam_user") || "@anonymous_scammer";

  const tarjetaHTML = `
    <li class="scam-card">
      <strong class="scam-user">${user}</strong>
      <p>${text}</p>
      <button class="btn-caer">Fall for scam (<span class="contador">0</span>)</button>
    </li>
    <br>
  `;

  muro.insertAdjacentHTML("afterbegin", tarjetaHTML);
  textarea.value = "";

  // Guarda el muro actualizado en localStorage
  localStorage.setItem("instascam_feed", muro.innerHTML);
});

// 3. Al dar o quitar "Fall for scam":
muro.addEventListener("click", (e) => {
  const btnCaer = e.target.closest(".btn-caer");
  if (!btnCaer) return;

  const contador = btnCaer.querySelector(".contador");
  let actual = Number(contador.textContent);

  if (btnCaer.classList.contains("liked")) {
    btnCaer.classList.remove("liked");
    contador.textContent = actual - 1;
  } else {
    btnCaer.classList.add("liked");
    contador.textContent = actual + 1;
  }

  // También guarda el nuevo número de likes en localStorage
  localStorage.setItem("instascam_feed", muro.innerHTML);
});
