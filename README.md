CRUD de Usuarios

Aplicación web para gestionar usuarios mediante operaciones CRUD: crear, consultar, actualizar y eliminar.

Tecnologías
Node.js
Express.js
PostgreSQL
EJS
HTML y CSS
Git y GitHub
Render
Estructura

crud-usuarios/ 
├── public/ 
│ └── style.css 
├── views/ │ 
├── index.ejs 
│ └── form.ejs 
├── db.js 
├── server.js 
├── package.json 
└── .gitignore

Base de datos

Se utiliza PostgreSQL con la tabla usuarios.

Campo	Tipo
id	SERIAL
nombre	VARCHAR(100)
correo	VARCHAR(150)
edad	INTEGER
creado_en	TIMESTAMP

La tabla se crea automáticamente al iniciar la aplicación.

Funcionalidades
Registrar usuarios.
Listar usuarios.
Editar usuarios.
Eliminar usuarios.
Guardar información en PostgreSQL.
Rutas principales
Método	Ruta	Descripción
GET	/	Lista los usuarios
GET	/usuarios/nuevo	Formulario de registro
POST	/usuarios	Crear usuario
GET	/usuarios/:id/editar	Formulario de edición
POST	/usuarios/:id	Actualizar usuario
POST	/usuarios/:id/eliminar	Eliminar usuario
Instalación local

Clonar el repositorio:

git clone https://github.com/saraisoto-crypto/crud-usuarios.git
cd crud-usuarios

Instalar dependencias:

npm install

Crear un archivo .env con:

DATABASE_URL=tu_url_de_postgresql

Ejecutar:

npm start

La aplicación estará disponible en:

http://localhost:3000
Despliegue

El proyecto fue desplegado en Render utilizando:

Web Service
Build Command: npm install
Start Command: npm start
Base de datos: PostgreSQL
Variable de entorno: DATABASE_URL
Aplicación desplegada

https://crud-usuarios-92k1.onrender.com/

Repositorio

https://github.com/saraisoto-crypto/crud-usuarios.git

Autora

Sarai Soto

Proyecto académico desarrollado en TECSUP.
