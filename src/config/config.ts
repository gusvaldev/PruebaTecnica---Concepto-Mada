import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

const sequelize = new Sequelize(
  "postgresql://postgres:gusPruebaTecnica123@db.mqvtdwugteezfmuzhilp.supabase.co:5432/postgres",
);

export const connectDatabase = async () => {
  try {
    await sequelize.authenticate();
    console.log("Conexion establecida");
  } catch (error) {
    console.error("Conexion fallida", error);
  }
};

export { sequelize };
