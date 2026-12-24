// Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  doc,
  updateDoc,
  increment,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyBF2QLJdV5_pd35PdKIjY5bDsBDMP4hZpg",
    authDomain: "instascam-f1a8a.firebaseapp.com",
    projectId: "instascam-f1a8a",
    storageBucket: "instascam-f1a8a.firebasestorage.app",
    messagingSenderId: "290665183369",
    appId: "1:290665183369:web:3b2016a74c3823509e2e58",
    measurementId: "G-31KW9EK85K"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);
const scamsRef = collection(db, "scams");

const textarea = document.getElementById("type-scam");
const muro = document.getElementById("muro");
const boton = document.getElementById("make-scam")

// Recordamos en localStorage solo qué IDs ya likeaste tú
let likedIds = JSON.parse(localStorage.getItem("instascam_liked") || "[]");

// 1. Escuchar el muro global en tiempo real
const q = query(scamsRef, orderBy("createdAt", "desc"));

onSnapshot(q, (snapshot) => {
  muro.innerHTML = ""; // Limpia el muro para redibujarlo actualizado

  snapshot.forEach((documento) => {
    const data = documento.data();
    const id = documento.id;
    const yaLikeado = likedIds.includes(id);

    // Creamos los nodos de forma segura (evita inyección HTML)
    const li = document.createElement("li");
    li.className = "scam-card";

    const strong = document.createElement("strong");
    strong.className = "scam-user";
    strong.textContent = data.user || "@anonymous_scammer";

    const p = document.createElement("p");
    p.textContent = data.text;

    const btn = document.createElement("button");
    btn.className = yaLikeado ? "btn-caer liked" : "btn-caer";
    btn.dataset.id = id;
    btn.textContent = `Fall for scam (${data.likes || 0})`;

    li.append(strong, p, btn);
    muro.appendChild(li);
  });
});

// 2. Publicar un nuevo scam en la nube
boton.addEventListener("click", async () => {
  const text = textarea.value.trim();
  if (text === "") return;

  const user = localStorage.getItem("instascam_user") || "@anonymous_scammer";
  textarea.value = "";

  await addDoc(scamsRef, {
    user: user,
    text: text,
    likes: 0,
    createdAt: serverTimestamp()
  });
});

// 3. Dar o quitar "Fall for scam" en Firestore
muro.addEventListener("click", async (e) => {
  const btnCaer = e.target.closest(".btn-caer");
  if (!btnCaer) return;

  const id = btnCaer.dataset.id;
  const scamDoc = doc(db, "scams", id);
  const yaLikeado = likedIds.includes(id);

  if (yaLikeado) {
    likedIds = likedIds.filter((item) => item !== id);
    localStorage.setItem("instascam_liked", JSON.stringify(likedIds));
    await updateDoc(scamDoc, { likes: increment(-1) });
  } else {
    likedIds.push(id);
    localStorage.setItem("instascam_liked", JSON.stringify(likedIds));
    await updateDoc(scamDoc, { likes: increment(1) });
  }
});
