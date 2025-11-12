Yol1 - Technical Test

# Frontend

**Stack Técnico**
- React Native (Expo SDK 54)
- TypeScript

**Get Started**
1. Clona el repositorio:
   ```bash
   git clone <url-del-repo>
   cd frontend-folder
   ```
2. Instala las dependencias:
   ```bash
   npm install
   # o, si prefieres Yarn:
   yarn install
   ```

> **Nota de configuración de API:**
>
> - Por defecto, la aplicación está configurada para comunicarse con `http://localhost:3000`.
> - Durante las pruebas, se utilizó **ngrok** como proxy para conectar el frontend con el backend.
> - Puedes modificar la URL base de la API de dos formas:
>   1. Editando el archivo: `./services/api.ts`
>   2. Definiendo la variable de entorno: `EXPO_PUBLIC_API_URL`


3. Inicia el servidor de desarrollo:
   ```bash
   npm run ios
   npm run android
   npm run web
   # o con Yarn:
   yarn ios
   yarn android
   yarn web
   ```

> **Credenciales por defecto:**  
> Al iniciar, puedes utilizar las siguientes credenciales de prueba:
>
> | Usuario  | Contraseña   | RUT        |
> |----------|--------------|------------|
> | admin    | @Admin123    | 00000000-0 |
> | guest1   | @Guest123    | 10000000-0 |
> | guest2   | @Guest123    | 20000000-0 |

o bien registrarte llenando el formulario.

En el home poodra colocar el RUT y consultar el score.