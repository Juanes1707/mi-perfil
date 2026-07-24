# mi-perfil

Proyecto React Native creado con Expo (mi-perfil).

## Requisitos

- Node.js (14+ recomendado)
- npm o yarn
- Expo CLI (opcional, se puede usar los scripts npm)
- Emulador Android/iOS o la app Expo Go en un dispositivo físico

## Instalación

Desde la carpeta del proyecto (`mi-perfil`) instala dependencias:

```bash
npm install
# o
# yarn
```

## Ejecutar la app

Inicia el servidor de desarrollo (Expo):

```bash
npm start
# o para abrir directamente en Android:
# npm run android
# para iOS:
# npm run ios
```

- Escanea el QR con Expo Go (Android/iOS) o usa un emulador.
- Archivos principales: `App.js` — aquí puedes editar la interfaz.

## Consejos rápidos

- Si no tienes Expo CLI instalado globalmente, `npm start` funciona igual (usa el paquete local).
- Para ver errores usa la consola donde ejecutaste `npm start` o la pestaña de Metro en el navegador que abre Expo.
- Si la imagen no carga, verifica la ruta en `require('./assets/...')`.

## Dependencias principales

- `expo` — ecosistema Expo
- `react` / `react-native` — núcleo de la app
- `expo-status-bar` — componente de barra de estado

Si quieres, puedo añadir instrucciones para generar una APK/APK o configurar el proyecto para producción.
