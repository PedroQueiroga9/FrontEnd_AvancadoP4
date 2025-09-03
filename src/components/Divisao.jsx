import React from 'react'

function Divisao({ num1, num2 }) {
  const resultado = num2 !== 0 ? num1 / num2 : "Não é possível dividir por zero";
  return <h1 className='divisao'>O resultado de {num1} / {num2} é igual a {resultado}</h1>;
}
export default Divisao