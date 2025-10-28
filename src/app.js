import "bootstrap";
import "./style.css";
import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function () {
  let pronoun = ['the', 'our'];
  let adjective = ['great', 'big']; // ✅ corregido
  let noun = ['jogger', 'racoon'];
  let extensions = ['.com', '.net', '.us', '.io'];

  // Contenedor donde se insertarán los dominios
  let container = document.getElementById('domain-list');

  // Limpiamos el contenedor por si tiene algo
  container.innerHTML = "";

  // Generar combinaciones con bucles for
  for (let i = 0; i < pronoun.length; i++) {
    for (let j = 0; j < adjective.length; j++) {
      for (let k = 0; k < noun.length; k++) {
        for (let l = 0; l < extensions.length; l++) {
          let domain = `${pronoun[i]}${adjective[j]}${noun[k]}${extensions[l]}`;

          // Mostrar en pantalla
          let li = document.createElement("li");
          li.textContent = domain;
          container.appendChild(li);
        }
      }
    }
  }
};
