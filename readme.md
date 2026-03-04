PRUEBA TECNICA BACKEND - CONCEPTO MADA

API REST para la gestión de productos del giro de zapatería y bolsas.

Tecnologías utilizadas para el backend:

- Typescript
- Express.JS
- PostgreSQL + Sequelize
- dotenv (No es necesario, puse las cosas en el codigo) -> En config.ts ya puse el string en texto plano, aunque se que es mala practica, pero por fines para su comodidad lo deje asi

PASOS PARA PODER EJECUTAR EL PROYECTO LOCALMENTE

1. Clonar el repositorio

- git clone https://github.com/gusvaldev/PruebaTecnica---Concepto-Mada.git
- cd PruebaTecnica---Concepto-Mada

2. Instalar las dependencias del proyecto

- npm install

3. Ejecutar el proyecto

- npm run dev

Como salida al ejecutar el proyecto debera salir lo siguiente:
Conexion establecida -> Significa que se ha conectado exitosamente a la base de datos
Servidor corriendo en el puerto 3000 -> La aplicacion esta corriendo exitosamente

---

ENDPOINTS DISPONIBLES

| METODO | RUTA | DESCRIPCION | VALIDACIONES
| 'GET' | /product | Obtiene absolutamente todos los productos de la base de datos | Que exista el producto

| 'GET' | /product?tipo=Bolsa | Obtiene los productos que sean de tipo bolsa | Que el tipo sea bolsa o zapato

| 'GET' | /product?tipo=Zapato | Obtiene los productos que sean de tipo zapato | Que el tipo sea bolsa o zapato

| 'GET' | /product/:id | Obtiene la informacion de un producto mediante su id | Que exista el producto

| 'POST' | /product | Crea un producto nuevo en la base de datos | Ningun campo debe estar vacio y que el tipo sea bolsa o zapato

| 'PUT' | /product/:id | Actualiza un producto de la base de datos | Ningun campo debe estar vacio y que el tipo sea bolsa o zapato

| 'DELETE' | /product/:id | Borra un producto por completo de la base de datos | Que exista el producto

EJEMPLO DE BODY PARA CREAR/ACTUALIZAR UN PRODUCTO

En formato json
{
"nombre": "Nike Air",
"color": "Negro",
"tipo" : "Zapato",
"talla": "8",
"precio": 1999.99
}

Estructura del proyecto
ConceptoMada_ExpressJS/
├── src/
│ ├── config/ # Carpeta que contiene la configuracion de la base de datos
│ ├── controllers/ # Carpeta que contiene los controllers que se encargan del manejo de peticiones y respuestas
│ ├── interfaces/ # Tipado de Typescript para los modelos
│ ├── models/ # Carpeta donde se implementan los modelos de las tablas de la base de datos
│ ├── routes/ # Registro de rutas a utilizar
│ ├── services/ # Lógica de negocio
│ └── app.ts # Punto de entrada de la aplicacion
├── .env # Variables de entorno
├── .gitignore
├── package.json
└── tsconfig.json
