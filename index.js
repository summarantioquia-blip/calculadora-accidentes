gviz_ext_api.onReady(function () {
  const container = document.getElementById('app');

  container.innerHTML = `
    <div style="font-family: Arial; padding: 15px;">
      <h2>Calculadora de Accidentes</h2>

      <label>No Accidentes periodo:</label><br>
      <input id="acc" type="number" style="width: 100%; margin-bottom: 10px;"><br>

      <label>Objetivo frecuencia:</label><br>
      <input id="obj" type="number" style="width: 100%; margin-bottom: 10px;"><br>

      <label>Frecuencia:</label><br>
      <input id="freq" type="number" style="width: 100%; margin-bottom: 10px;"><br>

      <button id="calc" style="
        padding: 10px 20px;
        background-color: #007bff;
        border: none;
        color: white;
        border-radius: 6px;
        cursor: pointer;
      ">Calcular</button>

      <h3 id="result" style="margin-top: 20px;"></h3>
    </div>
  `;

  document.getElementById("calc").onclick = () => {
    const acc = parseFloat(document.getElementById("acc").value);
    const obj = parseFloat(document.getElementById("obj").value);
    const freq = parseFloat(document.getElementById("freq").value);

    if (isNaN(acc) || isNaN(obj) || isNaN(freq) || freq === 0) {
      document.getElementById("result").innerHTML =
        "⚠ Por favor ingresa valores válidos.";
      return;
    }

    const result = (acc * obj) / freq;

    document.getElementById("result").innerHTML =
      "🔍 Resultado: <strong>" + result.toFixed(2) + "</strong>";
  };
});
