import type { Request, Response } from "express";
import {
  createProductService,
  deleteProductService,
  getAllProductsService,
  getProductService,
  updateProductService,
} from "../services/productService.js";
import { validateFields } from "../utils/validateFields.js";
import type { ProductType } from "../interfaces/ProductInterface.js";

export const getProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const product = await getProductService(Number(id));

    if (!product)
      return res
        .status(404)
        .json({ message: "No se ha encontrado el producto" });

    return res
      .status(200)
      .json({ message: "Informacion del producto", product });
  } catch (error) {
    console.error("Error al obtener el producto", error);
  }
};

export const getAllProducts = async (req: Request, res: Response) => {
  try {
    const { tipo } = req.query;
    if (tipo && tipo !== "Bolsa" && tipo !== "Zapato") {
      return res
        .status(400)
        .json({ message: "El tipo debe ser Bolsa o Zapato" });
    }
    const products = await getAllProductsService(tipo as ProductType["tipo"]);
    if (products.length === 0)
      return res
        .status(404)
        .json({ message: "No se han encontrado productos" });

    return res.status(200).json({ message: "Productos encontrados", products });
  } catch (error) {
    console.error("Error al obtener los productos", error);
  }
};

export const createProduct = async (req: Request, res: Response) => {
  try {
    const { nombre, color, talla, tipo, precio } = req.body;

    const error = validateFields({ nombre, color, talla, tipo, precio });
    if (error) return res.status(400).json({ message: error });

    const newProduct = await createProductService({
      nombre,
      color,
      tipo,
      talla,
      precio,
    });
    return res
      .status(201)
      .json({ message: "Producto creado exitosamente", newProduct });
  } catch (error) {
    res.status(500).json({ message: "Error al crear el producto", error });
  }
};

export const updateProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const { nombre, color, talla, tipo, precio } = req.body;

    const error = validateFields({ nombre, color, talla, tipo, precio });
    if (error) return res.status(400).json({ message: error });

    const updatedProduct = await updateProductService(Number(id), {
      nombre,
      color,
      talla,
      tipo,
      precio,
    });

    return res
      .status(200)
      .json({ message: "Producto actualizado correctamente", updatedProduct });
  } catch (error) {
    res.status(500).json({ message: "Error al actualizar el producto", error });
  }
};

export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id)
      return res
        .status(400)
        .json({ message: "No se han encontrado productos" });
    await deleteProductService(Number(id));
    return res.status(200).json({ message: "Producto eliminado" });
  } catch (error) {
    res.status(500).json({ message: "Error al eliminar el producto", error });
  }
};
