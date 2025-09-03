import React from "react";

function Divisao({ num1, num2 }) {
  return (
    <h1 className="adicao">
      O resultado de {num1} / {num2} é igual a{" "}
      {num2 !== 0 ? num1 / num2 : "Não é possível dividir por zero"}
    </h1>
  );
}

export default Divisao;