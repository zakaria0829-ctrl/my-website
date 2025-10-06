// 1. Skift tekst ved klik på knap
function skiftTekst() {
  document.getElementById("tekstAfsnit").textContent = "Teksten er nu skiftet!";
}

// 2. Skift baggrundsfarve
function skiftBaggrund() {
  const farver = ["#f9f9f9", "#ffe4e1", "#e1f7d5", "#d5e1f7", "#f7e1d5", "#222"];
  document.body.style.backgroundColor = farver[Math.floor(Math.random() * farver.length)];
}

// 3. Vis/Skjul et element
function visSkjul() {
  const afsnit = document.getElementById("skjulAfsnit");
  if (afsnit.style.display === "none") {
    afsnit.style.display = "block";
  } else {
    afsnit.style.display = "none";
  }
}

// 4. Simpel tæller
let count = 0;
function tælOp() {
  count++;
  document.getElementById("tæller").textContent = count;
}
function tælNed() {
  count--;
  document.getElementById("tæller").textContent = count;
}

// 5. Live tegnoptælling
function tegnTælling() {
  const input = document.getElementById("tegnInput");
  document.getElementById("tegnAntal").textContent = input.value.length;
}

// 6. Vis tekst fra inputfelt
function visTekst() {
  const tekst = document.getElementById("visInput").value;
  document.getElementById("visAfsnit").textContent = tekst;
}