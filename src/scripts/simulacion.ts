// Cuota fija (sistema francés). La TCEA es una tasa efectiva anual: se lleva a mensual con raíz 12.
export function simular(precio: number, inicial: number, anios: number, tcea: number) {
  const financiado = precio * (1 - inicial / 100);
  const meses = Math.round(anios * 12);
  const i = (1 + tcea / 100) ** (1 / 12) - 1;
  const cuota = i === 0 ? financiado / meses : (financiado * i) / (1 - (1 + i) ** -meses);
  const total = cuota * meses;
  return { financiado, cuota, total, intereses: total - financiado };
}
