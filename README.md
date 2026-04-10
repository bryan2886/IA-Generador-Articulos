# Generador de Publicaciones con IA

Aplicación web que genera textos cortos para redes sociales (máximo 255 caracteres) a partir de etiquetas (tags) definidas por el usuario, utilizando un modelo de lenguaje vía la API de OpenAI.

## Estructura del proyecto

```
GENERACION-ARTICULOS-IA/
├── backend/
│   ├── server.js         # API REST con Express
│   ├── package.json
│   └── .env              # Variables de entorno 
└── frontend/
    ├── index.html
    └── assets/
        ├── css/styles.css
        └── js/main.js
```

## Tecnologías

- **Frontend**: HTML5, CSS3, JavaScript vanilla
- **Backend**: Node.js, Express 5, OpenAI SDK
- **IA**: Cualquier modelo compatible con la API de OpenAI (OpenAI, OpenRouter, etc.)

## Requisitos previos

- [Node.js](https://nodejs.org/) v18 o superior
- XAMPP (o cualquier servidor HTTP para servir el frontend)
- Clave de API compatible con OpenAI

## Instalación

### 1. Clonar el repositorio

```bash
git clone <url-del-repositorio>
cd GENERACION-ARTICULOS-IA
```

### 2. Instalar dependencias del backend

```bash
cd backend
npm install
```

### 3. Configurar variables de entorno

Crea un archivo `.env` dentro de `backend/` con el siguiente contenido:

```env
API_KEY=tu_clave_api_aqui
API_URL=https://api.openai.com/v1   # o la URL de tu proveedor
MODEL=gpt-4o-mini                   # o el modelo que uses
```

### 4. Iniciar el backend

```bash
node server.js
```

El servidor estará disponible en `http://localhost:3000`.

### 5. Servir el frontend

Coloca la carpeta `frontend/` dentro del directorio `htdocs` de XAMPP (o cualquier servidor HTTP) y accede desde el navegador.

## Uso

1. Escribe una etiqueta en el campo de texto y pulsa **Enter** o **Espacio** para agregarla.
2. Repite el paso anterior para añadir más etiquetas.
3. Haz clic en **Generar texto**.
4. El texto generado aparecerá en la parte inferior de la página.

Para eliminar una etiqueta, haz clic en el icono **×** junto a ella.

## Endpoint de la API

| Método | Ruta        | Descripción                        |
|--------|-------------|------------------------------------|
| POST   | `/generate` | Genera un texto a partir de tags   |

### Body (JSON)

```json
{
  "tags": ["viaje", "playa", "verano"]
}
```

### Respuesta exitosa

```json
{
  "text": "El verano en la playa es pura magia..."
}
```

## Notas

- El archivo `.env` **no debe subirse a Git**. Asegúrate de incluirlo en `.gitignore`.
- La carpeta `node_modules/` tampoco debe subirse a Git.
