[README.md](https://github.com/user-attachments/files/26998752/README.md)
# TodoApp - Prueba Tecnica Ionic

Aplicacion de lista de tareas (To-Do List) construida con Ionic 8 y Angular 20, con soporte para categorias, almacenamiento local, Firebase Remote Config y compilacion para Android mediante Capacitor.

---

## Tabla de contenidos

- [Requisitos previos](#requisitos-previos)
- [Instalacion](#instalacion)
- [Ejecutar en web](#ejecutar-en-web)
- [Compilar y ejecutar en Android](#compilar-y-ejecutar-en-android)
- [Nota sobre iOS](#nota-sobre-ios)
- [Firebase Remote Config](#firebase-remote-config)
- [Funcionalidades implementadas](#funcionalidades-implementadas)
- [Optimizaciones de rendimiento](#optimizaciones-de-rendimiento)
- [Respuestas a preguntas de la prueba](#respuestas-a-preguntas-de-la-prueba)

---

## Requisitos previos

- Node.js 18 o superior
- npm 9 o superior
- Ionic CLI: `npm install -g @ionic/cli`
- Android Studio (para compilar en Android)
- JDK 17
- Variables de entorno de Android configuradas: `ANDROID_HOME` y `JAVA_HOME`

---

## Instalacion

```bash
# Clonar el repositorio
git clone <https://github.com/Yan1710/TodoApp.git>
cd todoApp

# Instalar dependencias
npm install
```

---

## Ejecutar en web

```bash
ionic serve
```

La aplicacion se abre automaticamente en `http://localhost:8100`.

---

## Compilar y ejecutar en Android

### Paso 1 - Generar el build web

```bash
ionic build
```

### Paso 2 - Sincronizar con Capacitor

```bash
npx cap sync android
```

Este comando copia el build generado en `www/` hacia la carpeta `android/app/src/main/assets/public` y actualiza los plugins nativos.

### Paso 3 - Opcion A: Abrir en Android Studio

```bash
npx cap open android
```

Dentro de Android Studio:

1. Esperar a que Gradle termine de sincronizar.
2. Seleccionar el dispositivo o emulador en la barra superior.
3. Presionar el boton Run (triangulo verde) o usar `Shift + F10`.

### Paso 3 - Opcion B: Generar APK por linea de comandos

```bash
cd android
./gradlew assembleDebug
```

El APK queda en:

```
android/app/build/outputs/apk/debug/app-debug.apk
```

Para instalarlo directamente en un dispositivo conectado por USB (con depuracion USB activada):

```bash
adb install android/app/build/outputs/apk/debug/app-debug.apk
```

Para lanzar la app despues de instalar:

```bash
adb shell am start -n io.ionic.starter/.MainActivity
```

### Requisitos del dispositivo Android

- Android 7.0 (API 24) o superior
- Depuracion USB habilitada (para instalacion via ADB)

---

## Nota sobre iOS

La compilacion para iOS requiere obligatoriamente un equipo Mac con Xcode instalado. El proyecto utiliza Capacitor como puente nativo, por lo que para agregar la plataforma iOS se ejecutaria:

```bash
npx cap add ios
npx cap open ios
```

Y desde Xcode se generaria el archivo IPA mediante `Product > Archive`. Dado que el entorno de desarrollo es Windows, no fue posible generar el archivo IPA para esta entrega.

---

## Nota sobre Cordova vs Capacitor

El documento de la prueba menciona Cordova como framework de compilacion hibrida. Este proyecto utiliza Capacitor, que es el sucesor oficial de Cordova desarrollado por el mismo equipo de Ionic. Capacitor ofrece mejor integracion con las APIs nativas modernas, soporte nativo para Android e iOS sin plugins adicionales, y es el estandar recomendado para proyectos nuevos con Ionic desde la version 4 en adelante. La estructura del proyecto y el flujo de compilacion son equivalentes en terminos funcionales a lo que pide el requerimiento.

---

## Firebase Remote Config

La aplicacion integra Firebase Remote Config para controlar funcionalidades en tiempo real sin necesidad de publicar una nueva version.

### Parametro configurado

| Parametro | Tipo | Descripcion |
|-----------|------|-------------|
| `show_categories` | Boolean | Activa o desactiva el filtro de categorias en la pantalla principal |

### Como probar el feature flag

1. Ingresar a la consola de Firebase: [https://console.firebase.google.com](https://console.firebase.google.com)
2. Seleccionar el proyecto `todo-app-2345e`.
3. Ir a **Remote Config** en el menu lateral.
4. Buscar el parametro `show_categories`.
5. Cambiar el valor entre `true` y `false`.
6. Presionar **Publicar cambios**.
7. En la aplicacion, deslizar hacia abajo para hacer pull-to-refresh.
8. El filtro de categorias aparece o desaparece segun el valor configurado.

### Comportamiento

- `true`: se muestra el selector de filtro por categoria en la pantalla principal.
- `false`: el selector de filtro queda oculto. Las tareas siguen teniendo categoria asignada, solo se oculta la UI de filtrado.

---

## Funcionalidades implementadas

### Gestion de tareas

- Agregar nuevas tareas con texto libre.
- Asignar una categoria al crear la tarea.
- Marcar tareas como completadas (tachado visual).
- Eliminar tareas individuales.

### Gestion de categorias

- Crear nuevas categorias.
- Editar el nombre de una categoria existente.
- Eliminar categorias.

### Filtrado

- Filtrar la lista de tareas por categoria mediante un selector desplegable.
- Opcion "Todas" para mostrar todas las tareas sin filtro.

### Otras funcionalidades

- Pull-to-refresh: deslizar hacia abajo refresca los datos y re-consulta Firebase Remote Config.
- Persistencia local: tareas y categorias se guardan en `localStorage` y sobreviven al cierre de la app.
- Feature flag via Firebase Remote Config para mostrar u ocultar el filtro de categorias.

---

## Optimizaciones de rendimiento

- `trackBy` en todas las listas renderizadas con `*ngFor`, lo que evita que Angular destruya y recree los nodos del DOM cuando la lista cambia.
- Importaciones standalone de componentes Ionic individuales (`IonHeader`, `IonButton`, etc.) en lugar de `IonicModule` completo, lo que reduce el bundle inicial al incluir solo los componentes realmente usados.
- Carga diferida (lazy loading) de rutas configurada con `loadComponent` en el router, por lo que la pagina de categorias no se descarga hasta que el usuario la visita.
- `PreloadAllModules` activado en el router para precargar los modulos diferidos en segundo plano una vez que la app ha cargado, eliminando el retardo en la primera navegacion.

---

## Respuestas a preguntas de la prueba

### Cuales fueron los principales desafios al implementar las nuevas funcionalidades?

El desafio mas significativo fue la incompatibilidad entre los dos sistemas de inicializacion de Ionic 8. El archivo `main.ts` configuraba la app con `provideIonicAngular()` de `@ionic/angular/standalone`, que es el modo moderno basado en componentes standalone. Sin embargo, las paginas importaban `IonicModule` de `@ionic/angular`, que es el modo NgModule anterior. En el navegador esta combinacion funcionaba con limitaciones visuales, pero en el WebView de Android (Capacitor) los componentes `ion-*` se renderizaban como elementos HTML desconocidos sin estilos ni comportamiento, dejando la pantalla practicamente en blanco. La solucion fue reemplazar `IonicModule` por importaciones individuales de cada componente desde `@ionic/angular/standalone` en cada pagina.

El segundo desafio fue el comportamiento del feature flag de Firebase Remote Config. Al ser `ngOnInit` un metodo `async`, una excepcion en `fetchAndActivate` terminaba silenciosamente la promesa sin ejecutar las lineas siguientes, dejando el valor de `showCategories` en `true` permanentemente. La correccion fue encapsular la llamada en un bloque `try/catch` para garantizar que la asignacion del valor siempre se ejecute independientemente del resultado del fetch.

### Que tecnicas de optimizacion de rendimiento aplicaste y por que?

Se aplicaron cuatro tecnicas principales. La primera fue `trackBy` en los bucles `*ngFor` de tareas y categorias: Angular por defecto destruye y recrea todos los nodos del DOM cuando cambia el array, incluso si solo cambio un elemento. Con `trackBy` identifica cada elemento por su `id` y solo modifica los nodos que realmente cambiaron, lo que reduce operaciones de DOM y mejora la fluidez en listas largas.

La segunda fue el uso de importaciones standalone individuales de Ionic en lugar de `IonicModule`. Importar el modulo completo incluye todos los componentes de Ionic en el bundle aunque no se usen. Importar solo `IonHeader`, `IonButton`, etc., reduce el tamano del JavaScript descargado inicialmente.

La tercera fue lazy loading de rutas con `loadComponent`: la pagina de categorias no se incluye en el bundle principal y solo se descarga cuando el usuario navega a ella, acelerando la carga inicial.

La cuarta fue `PreloadAllModules`, que trabaja en conjunto con el lazy loading: una vez que la app cargo, descarga en segundo plano los modulos diferidos para que la navegacion posterior sea inmediata.

### Como aseguraste la calidad y mantenibilidad del codigo?

Se separaron las responsabilidades en capas claras: los servicios `TaskService` y `CategoryService` encapsulan toda la logica de acceso a datos y mutacion, mientras que los componentes solo orquestan la UI y delegan en los servicios. Esto hace que cualquier cambio en el mecanismo de persistencia (por ejemplo, migrar de `localStorage` a una base de datos) solo afecte al servicio correspondiente sin tocar los componentes.

Los modelos `Task` y `Category` estan definidos como interfaces TypeScript en archivos separados, lo que garantiza tipado estatico en toda la aplicacion y hace que los errores de estructura de datos se detecten en tiempo de compilacion.

El `RemoteConfigService` aísla completamente la dependencia de Firebase, de modo que si en el futuro se cambia el proveedor de feature flags, el cambio queda contenido en un solo archivo.

Por ultimo, el uso de componentes standalone con importaciones explicitas hace que cada pagina sea autodescriptiva: al leer el array `imports` del decorador `@Component` se sabe exactamente de que depende esa pagina, sin necesidad de rastrear modulos globales.

