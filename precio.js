/**
 * Calcula el precio total de las plazas reservadas.
 *
 * @param {number} plazas - Número de plazas reservadas.
 * @param {number} precio - Precio de cada plaza.
 * @returns {number} Importe total de la reserva.
 * @example
 * total(2, 5); // 10
 */
export const total = (plazas, precio) => plazas * precio;