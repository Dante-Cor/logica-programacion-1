// Programa en JavaScript
const num1 = parseFloat(prompt("Ingresa el primer número:"));
const num2 = parseFloat(prompt("Ingresa el segundo número:"));
const num3 = parseFloat(prompt("Ingresa el tercer número:"));

if (num1 === num2 && num2 === num3) {
    const igualdad = "Los números son iguales.";
    console.log(igualdad);
    document.getElementById("salida").textContent = igualdad;
  } else {
    const nums = [num1, num2, num3];
    const descenso = [...nums].sort((a, b) => b - a).join(", ");
    const ascenso = [...nums].sort((a, b) => a - b).join(", ");

    console.log(descenso);
    console.log(ascenso);

    document.getElementById("salida").innerHTML = `
      <p>De mayor a menor: ${descenso}</p>
      <p>De menor a mayor: ${ascenso}</p>
    `;
  }
