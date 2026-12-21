export const ZONAS = [
  { valor: "salon", texto: "Salón" },
  { valor: "ventanal", texto: "Ventanal" },
  { valor: "patio", texto: "Patio" },
];

export const CAPACIDAD_MIN = 1;
export const CAPACIDAD_MAX = 12;
export const NOMBRE_MAX = 30;

export const textoZona = (valor) => ZONAS.find((z) => z.valor === valor)?.texto ?? valor;
