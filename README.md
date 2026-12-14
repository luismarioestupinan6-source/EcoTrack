# Welcome to your Expo app 👋

EcoTrack Mobile

Descripción del proyecto

EcoTrack Mobile es una aplicación móvil que permite registrar incidentes ambientales desde un celular Android.

Con esta aplicación se pueden reportar problemas relacionados con residuos sólidos, vertimientos, arbolado y ruido. También permite tomar fotografías y guardar la ubicación del incidente mediante el GPS.

Estructura de carpetas

EcoTrack/
│
├── src/
│   ├── app/
│   │   ├── _layout.tsx
│   │   └── index.tsx
│   │
│   ├── components/
│   │   ├── CategorySelector.jsx
│   │   └── IncidentCard.jsx
│   │
│   └── hooks/
│       └── useEcoSensors.js
│
├── assets/
├── app.json
├── eas.json
├── package.json
└── README.md

Instalación del proyecto

Para ejecutar el proyecto en un computador se deben seguir estos pasos:

 Descargar el proyecto desde GitHub.

git clone https://github.com/luismarioestupinan6-source/EcoTrack.git

Entrar a la carpeta:

cd EcoTrack

Instalar las dependencias:

npm install

Ejecutar la aplicación:

npx expo start

Capturas de pantalla

En este espacio se agregarán las imágenes de la aplicación funcionando en un celular Android.

Pantalla principal.

Registro de incidentes.

Selección de fotografía.

Ubicación GPS.

Lista de reportes.

Descarga de la aplicación

Nombre: EcoTrack Mobile
Sistema: Android
Formato: APK

Enlace de descarga:  Se esta compilando
[Consultar y descargar EcoTrack Mobile](https://expo.dev/accounts/junitoklk/projects/ecotrack/builds/066357d0-8f09-4d43-8393-ed4e121cfe50)

Código QR: Pendiente de generar con el enlace del APK.

Repositorio GitHub

El código del proyecto se encuentra en el siguiente repositorio:

https://github.com/luismarioestupinan6-source/EcoTrack

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **src/app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **example** directory and create a blank **src/app** directory where you can start developing.

### Other setup steps

- To set up ESLint for linting, run `npx expo lint`, or follow our guide on ["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)
- If you'd like to set up unit testing, follow our guide on ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)
- Learn more about the TypeScript setup in this template in our guide on ["Using TypeScript"](https://docs.expo.dev/guides/typescript/)

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
