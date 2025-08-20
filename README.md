# Shrine App

## Despliegue en Netlify

Esta aplicación está configurada para ser desplegada fácilmente en Netlify. Sigue estos pasos para desplegarla:

### Opción 1: Despliegue directo desde GitHub

1. Sube este repositorio a GitHub.
2. Inicia sesión en [Netlify](https://app.netlify.com/).
3. Haz clic en "New site from Git".
4. Selecciona GitHub como proveedor de Git.
5. Selecciona el repositorio que contiene la aplicación Shrine.
6. En la configuración de despliegue:
   - Build command: Deja en blanco o escribe `npm run build`
   - Publish directory: `.`
7. Haz clic en "Deploy site".

### Opción 2: Despliegue mediante CLI de Netlify

1. Instala la CLI de Netlify:
   ```
   npm install netlify-cli -g
   ```

2. Inicia sesión en tu cuenta de Netlify:
   ```
   netlify login
   ```

3. Inicializa tu sitio (desde la carpeta del proyecto):
   ```
   netlify init
   ```

4. Despliega tu sitio:
   ```
   npm run deploy
   ```

5. Para desplegar a producción:
   ```
   npm run deploy:prod
   ```

## Estructura del Proyecto

- `index.html`: Página principal de la aplicación
- `login.html`: Página de inicio de sesión
- `styles.css` y `login-styles.css`: Estilos de la aplicación
- `script.js`: Funcionalidad JavaScript
- `netlify.toml`: Configuración de Netlify
- `_redirects`: Reglas de redirección para Netlify

## Características

- Interfaz moderna con efectos de partículas
- Sistema de pestañas para navegación
- Página de inicio de sesión
- Diseño responsivo

## Desarrollado por

@SOUGX.SENSI