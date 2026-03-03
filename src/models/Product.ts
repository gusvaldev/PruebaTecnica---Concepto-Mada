import { DataTypes, Model } from "sequelize";
import type { Optional } from "sequelize";
import { sequelize } from "../config/config.js";
import type { ProductType } from "../interfaces/ProductInterface.js";

interface ProductCreationAttributes extends Optional<ProductType, "id"> {}

class Product
  extends Model<ProductType, ProductCreationAttributes>
  implements ProductType
{
  declare id: number;
  declare nombre: string;
  declare color: string;
  declare tipo: "Bolsa" | "Zapato";
  declare talla: string;
  declare precio: number;
}

Product.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nombre: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    color: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    tipo: {
      type: DataTypes.ENUM("Bolsa", "Zapato"),
      allowNull: false,
    },
    talla: {
      type: DataTypes.STRING(8),
      allowNull: false,
    },
    precio: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "Product",
    timestamps: false,
  },
);

export { Product };
