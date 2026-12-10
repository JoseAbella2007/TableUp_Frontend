// Reglas de las mesas. Tienen que coincidir con el modelo del back (src/model/mesas.js):
// si cambian las zonas o el rango de capacidad, hay que cambiarlo en los dos lados.
export const ZONAS = [
  { valor: "salon", texto: "Salón" },
  { valor: "ventanal", texto: "Ventanal" },
  { valor: "terraza", texto: "Terraza" },
];

export const CAPACIDAD_MIN = 1;
export const CAPACIDAD_MAX = 12;
export const NOMBRE_MAX = 30;

export const textoZona = (valor) => ZONAS.find((z) => z.valor === valor)?.texto ?? valor;
