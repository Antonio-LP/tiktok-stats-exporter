# Data TikTok - Extractor de Datos

Este proyecto extrae y procesa datos de videos de TikTok, generando un archivo Excel con estadísticas y métricas.

## ⚠️ Seguridad

**IMPORTANTE**: Este proyecto contiene información sensible que NO debe ser compartida públicamente:

- Tokens de autenticación de TikTok (`refresh_token`, `x-signature`, `signaturev3`)
- IDs únicos de videos (`item_id`, `file_id`, `video_id`)
- URLs firmadas con tokens de acceso
- Datos personales de contenido

El archivo `index.js` está excluido del repositorio por seguridad (ver `.gitignore`).

## 📋 Requisitos

- Node.js
- npm

## 🚀 Instalación

1. Clona el repositorio:
```bash
git clone <url-del-repositorio>
cd "DATA TIKTOK"
```

2. Instala las dependencias:
```bash
npm install
```

3. Crea tu archivo `index.js`:
   - Copia `index.example.js` a `index.js`
   - Reemplaza los datos de ejemplo con tus datos reales de TikTok

## 📥 Obtención de Datos de Videos

Los datos de videos se obtienen desde la **API de TikTok Creator Portal** o mediante la **exportación de datos de tu cuenta de TikTok**. Aquí te explicamos cómo obtenerlos:

### Método 1: Exportación de Datos desde TikTok Creator Portal

1. **Accede a TikTok Creator Portal:**
   - Ve a [https://www.tiktok.com/creator-portal](https://www.tiktok.com/creator-portal)
   - Inicia sesión con tu cuenta de TikTok

2. **Navega a la sección de Videos:**
   - En el menú lateral, busca la opción "Content" o "Videos"
   - Aquí verás todos tus videos publicados

3. **Exporta los datos:**
   - TikTok Creator Portal permite ver los datos de tus videos
   - Los datos incluyen: descripción, fechas, duración, likes, views, URLs, etc.
   - Copia la respuesta JSON de la API o exporta los datos

4. **Estructura de datos:**
   - Los datos vienen en formato JSON con un array de objetos `videos`
   - Cada video contiene campos como: `item_id`, `desc`, `create_time`, `post_time`, `like_count`, `play_count`, `duration`, `cover_url`, `play_addr`, etc.

### Método 2: API de TikTok (Recomendado para desarrolladores)

Si tienes acceso a la API de TikTok:

1. **Autenticación:**
   - Obtén tus credenciales de API desde [TikTok Developer Portal](https://developers.tiktok.com/)
   - Configura OAuth 2.0 para autenticación

2. **Endpoint para obtener videos:**
   ```
   GET /video/list/
   ```
   - Este endpoint devuelve la lista de videos de tu cuenta
   - Incluye todos los metadatos necesarios

3. **Estructura de respuesta:**
   - La respuesta JSON debe tener el mismo formato que se muestra en `index.example.js`
   - Guarda la respuesta en tu archivo `index.js`

### Método 3: Inspección de Red (Network Inspector)

Si estás usando TikTok Creator Portal en el navegador:

1. **Abre las herramientas de desarrollador:**
   - Presiona `F12` o clic derecho → "Inspeccionar"
   - Ve a la pestaña "Network" (Red)

2. **Filtra las peticiones:**
   - Filtra por "XHR" o "Fetch"
   - Busca peticiones que contengan "video" o "aweme" en la URL

3. **Copia la respuesta:**
   - Haz clic en la petición que devuelve los datos de videos
   - Ve a la pestaña "Response" o "Preview"
   - Copia el JSON completo

4. **Formatea los datos:**
   - Asegúrate de que el JSON tenga la estructura correcta
   - El array debe llamarse `videos` y contener objetos con la estructura mostrada en `index.example.js`

### ⚠️ Importante sobre los Datos

- **Tokens y firmas:** Los datos incluyen tokens de autenticación (`refresh_token`, `x-signature`, `signaturev3`) que son sensibles
- **No compartas:** Nunca subas tu archivo `index.js` con datos reales a repositorios públicos
- **Expiración:** Los tokens y URLs firmadas pueden expirar, así que los datos pueden necesitar actualizarse periódicamente
- **Privacidad:** Estos datos son personales y contienen información sobre tu cuenta y contenido

### 📋 Campos Requeridos en los Datos

Para que el script funcione correctamente, cada video debe tener al menos estos campos:

- `desc`: Descripción del video
- `post_time`: Timestamp de publicación (en segundos Unix)
- `create_time`: Timestamp de creación (en segundos Unix)
- `duration`: Duración en milisegundos
- `like_count`: Número de likes (como string)
- `play_count`: Número de visualizaciones (como string)

## 📖 Uso

### Paso 1: Preparar los Datos

Una vez que tengas los datos de TikTok (ver sección anterior), estructura tu archivo `index.js` así:

```javascript
const videos = [
    {
        "desc": "Descripción del video",
        "post_time": "1758497400",
        "create_time": "1758029339",
        "duration": 16928,
        "like_count": "10",
        "play_count": "100",
        // ... otros campos opcionales
    },
    // ... más videos
]

// Función para convertir timestamps
function formatDateColombia(unixSeconds) {
  // ... (ver index.example.js)
}

// Procesar y exportar
const result = videos.map(v => ({
    description: v.desc,
    post_time: formatDateColombia(v.post_time),
    create_time: formatDateColombia(v.create_time),
    duration_seconds: v.duration || null,
    likes: parseInt(v.like_count || 0),
    views: parseInt(v.play_count || 0)
}));

console.log(JSON.stringify(result, null, 2));
```

### Paso 2: Generar el Archivo Excel

1. Asegúrate de tener tu archivo `index.js` con los datos de tus videos
2. Ejecuta el extractor:
```bash
node extractToExcel.js
```

3. El archivo `videos_data.xlsx` se generará con:
   - **Hoja "Videos":** Datos detallados de cada video
     - Descripción
     - Fecha de publicación (formato: YYYY-MM-DD HH:MM:SS, hora Colombia)
     - Fecha de creación
     - Duración en segundos
     - Número de likes
     - Número de visualizaciones
   - **Hoja "Resumen":** Estadísticas generales
     - Total de videos
     - Videos con likes/views
     - Totales y promedios de likes, views y duración

## 📁 Estructura del Proyecto

```
DATA TIKTOK/
├── index.js              # ⚠️ NO incluido en Git (contiene datos sensibles)
├── index.example.js      # Ejemplo de estructura sin datos reales
├── extractToExcel.js     # Script para generar Excel
├── package.json          # Dependencias del proyecto
├── .gitignore           # Archivos excluidos del repositorio
└── README.md            # Este archivo
```

## 🔒 Archivos Excluidos

Los siguientes archivos NO se suben a GitHub por seguridad:
- `index.js` (contiene datos sensibles)
- `videos_data.xlsx` (archivo generado)
- `node_modules/` (dependencias)

## 📝 Notas

- **Zona horaria:** Los timestamps se convierten automáticamente a hora de Colombia (GMT-5)
- **Procesamiento:** El script procesa todos los videos en el array `videos`
- **Estadísticas:** Incluye total de videos, likes, views, duración promedio, etc.
- **Formato de fechas:** Las fechas se muestran en formato `YYYY-MM-DD HH:MM:SS`
- **Duración:** La duración se almacena en milisegundos en los datos originales, pero se muestra en segundos en el Excel

## 🔧 Solución de Problemas

### Error: "Cannot find module 'xlsx'"
```bash
npm install
```

### Error: "index.js no encontrado"
- Asegúrate de haber creado `index.js` desde `index.example.js`
- Verifica que el archivo esté en el mismo directorio que `extractToExcel.js`

### Error: "Unexpected token" o errores de parsing
- Verifica que el JSON en `index.js` esté bien formateado
- Asegúrate de que el array `videos` esté correctamente cerrado
- Usa un validador JSON online para verificar la sintaxis

### Los datos no aparecen en el Excel
- Verifica que el array `videos` no esté vacío
- Asegúrate de que los campos requeridos (`desc`, `post_time`, etc.) estén presentes
- Revisa la consola para ver si hay errores durante la ejecución

### Las fechas aparecen incorrectas
- Los timestamps deben estar en segundos Unix (no milisegundos)
- Verifica que `post_time` y `create_time` sean números válidos

## ⚡ Scripts Disponibles

```bash
# Generar archivo Excel
node extractToExcel.js
```

## 📊 Formato de Datos

### Estructura del Array `videos`

Cada objeto en el array debe seguir esta estructura (ver `index.example.js` para más detalles):

```javascript
{
    "desc": "Descripción del video",
    "post_time": "1758497400",        // Timestamp Unix en segundos
    "create_time": "1758029339",      // Timestamp Unix en segundos
    "duration": 16928,                // Duración en milisegundos
    "like_count": "10",               // Número de likes (string)
    "play_count": "100",              // Número de views (string)
    "item_id": "7550678490484362552", // ID único del video
    "cover_url": [...],               // URLs de las miniaturas
    "play_addr": [...],               // URLs de los videos
    // ... otros campos opcionales
}
```

### Datos Extraídos

El script extrae y procesa los siguientes campos:

| Campo Original | Campo en Excel | Descripción |
|---------------|----------------|-------------|
| `desc` | `description` | Descripción del video |
| `post_time` | `post_time` | Fecha de publicación (formato legible) |
| `create_time` | `create_time` | Fecha de creación (formato legible) |
| `duration` | `duration_seconds` | Duración convertida a segundos |
| `like_count` | `likes` | Número de likes (convertido a número) |
| `play_count` | `views` | Número de visualizaciones (convertido a número) |

## 🔗 Recursos Útiles

- [TikTok Creator Portal](https://www.tiktok.com/creator-portal) - Portal oficial para creadores
- [TikTok Developer Portal](https://developers.tiktok.com/) - Documentación de la API
- [Node.js Documentation](https://nodejs.org/docs/) - Documentación de Node.js
- [SheetJS (xlsx) Documentation](https://docs.sheetjs.com/) - Documentación de la librería xlsx

## 📄 Licencia

ISC

---

**Nota:** Este proyecto es para uso personal. Asegúrate de cumplir con los términos de servicio de TikTok al usar sus datos.

