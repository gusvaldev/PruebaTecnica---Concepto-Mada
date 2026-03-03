import type { ProductType } from "../interfaces/ProductInterface.js";

const validateFields = (body: Omit<ProductType, "id">): string | null => {
  const { nombre, color, talla, tipo, precio } = body;

  if (!nombre.trim()) return "El nombre es requerido";
  if (!color.trim()) return "El color es requerido";
  if (!talla.trim()) return "La talla es requerida";
  if (tipo.trim() !== "Bolsa" && tipo.trim() !== "Zapato")
    return "El tipo debe ser Bolsa o Zapato";
  if (typeof precio !== "number" || precio <= 0)
    return "El precio debe ser un numero mayor a 0";

  return null;
};

export { validateFields };
