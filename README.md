# Simulador de Post de Facebook en React

Esta aplicación simula un post de Facebook usando React con hooks (useState, useEffect y useContext).

## Características

- Componente Post con foto de usuario, nombre, texto e imagen opcional
- Botones para Like, Comentar y Compartir
- Sistema de comentarios con respuestas anidadas
- Estado gestionado con useState y useContext
- useEffect para simular carga inicial
- Estilos CSS que imitan la apariencia de Facebook

## Estructura del Proyecto

- `src/App.jsx`: Componente principal de la aplicación
- `src/components/Post.jsx`: Componente del post
- `src/components/Comment.jsx`: Componente para comentarios
- `src/components/LikeButton.jsx`: Botón de like
- `src/components/PostContext.jsx`: Contexto para estado global del post

## Instalación y Ejecución

1. Instala las dependencias:
   ```bash
   npm install
   ```

2. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```

3. Abre http://localhost:5173 en tu navegador

## Uso

- Haz clic en "Like" para aumentar el contador de likes
- Escribe un comentario en el campo de texto y presiona "Comentar"
- Responde a comentarios haciendo clic en "Responder"
- Comparte el post con el botón "Compartir" (muestra un alert y console.log)
