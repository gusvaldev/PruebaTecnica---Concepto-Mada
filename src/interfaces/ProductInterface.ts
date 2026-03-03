export interface ProductType {
  id: number;
  nombre: string;
  color: string;
  talla: string;
  tipo: "Bolsa" | "Zapato";
  precio: number;
}
