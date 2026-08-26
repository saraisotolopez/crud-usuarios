CRUD de Usuarios

Aplicación web para gestionar usuarios mediante operaciones CRUD: crear, consultar, actualizar y eliminar.

Tecnologías
Node.js
Express.js
PostgreSQL
EJS
HTML5 y CSS3
Git y GitHub
Render

Estructura del proyecto
crud-usuarios/
│
├── public/
│   └── style.css
│
├── views/
│   ├── index.ejs
│   └── form.ejs
│
├── db.js
├── server.js
├── package.json
├── package-lock.json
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

Instalar las dependencias:

npm install

Crear un archivo .env:

DATABASE_URL=tu_url_de_postgresql

Ejecutar la aplicación:

npm start

La aplicación estará disponible en:

http://localhost:3000
Despliegue

El proyecto fue desplegado en Render utilizando un Web Service y una base de datos PostgreSQL.

Build Command:

npm install

Start Command:

npm start

Variable de entorno:

DATABASE_URL
Aplicación desplegada

https://crud-usuarios-92k1.onrender.com/

Repositorio

https://github.com/saraisoto-crypto/crud-usuarios.git

Portafolio

Puedes conocer más sobre mis proyectos y perfil en mi portafolio:

https://saraisoto-crypto.github.io/

Repositorio del portafolio:

https://github.com/saraisoto-crypto/saraisoto-crypto.github.io

Autora

Sarai Soto

Proyecto académico desarrollado en TECSUP
