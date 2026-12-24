
// Publish Account Setting

const inputUser = document.getElementById("username"); // Usa el id de tu input
const btnSave = document.getElementById("edit-btn");   // O querySelector(".tu-clase")

// Muestra el usuario actual si ya había guardado uno antes
inputUser.value = localStorage.getItem("instascam_user") || "";

btnSave.addEventListener("click", () => {
  let user = inputUser.value.trim();

  if (user !== "" && !user.startsWith("@")) {
    user = "@" + user; // Le pone @ solo si olvidó escribirlo
  }

  localStorage.setItem("instascam_user", user);
  window.location.href = "../index.html";
});
