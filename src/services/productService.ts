import { Product } from "../models/Product.js";
import type { ProductType } from "../interfaces/ProductInterface.js";

const getProductService = async (
  id: ProductType["id"],
): Promise<Product | null> => {
  const product = await Product.findByPk(id);
  return product;
};

const getAllProductsService = async (
  tipo?: ProductType["tipo"],
): Promise<Product[]> => {
  const products = await Product.findAll({
    where: tipo ? { tipo } : {},
  });

  return products;
};

const createProductService = async (
  productData: Omit<ProductType, "id">,
): Promise<Product> => {
  const newProduct = await Product.create(productData);
  return newProduct;
};

const updateProductService = async (
  id: ProductType["id"],
  productData: Partial<Omit<ProductType, "id">>,
) => {
  const product = await Product.findByPk(id);

  if (!product) throw new Error("Producto no encontrado");

  await product.update(productData);
  return product;
};

const deleteProductService = async (id: ProductType["id"]) => {
  const product = await Product.findByPk(id);
  if (!product) throw new Error("Producto no encontrado");
  await product.destroy();
};

export {
  getProductService,
  getAllProductsService,
  createProductService,
  updateProductService,
  deleteProductService,
};
