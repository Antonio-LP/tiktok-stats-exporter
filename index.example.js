// ⚠️ ARCHIVO DE EJEMPLO
// Este archivo muestra la estructura que debe tener index.js
// NO contiene datos reales por seguridad

const videos = [
    // Ejemplo de estructura de un video
    {
        "comment_count": "0",
        "cover_url": [
            "https://ejemplo.com/imagen.jpg?refresh_token=TOKEN_AQUI&x-signature=FIRMA_AQUI"
        ],
        "create_time": "1234567890",
        "desc": "Descripción del video de ejemplo",
        "duration": 30000,
        "favorite_count": "0",
        "in_review": false,
        "is_pinned": false,
        "item_id": "1234567890123456789",
        "item_type": 1,
        "like_count": "0",
        "permissions": {
            "can_add_to_playlist": {
                "reason": "",
                "show_type": 1
            },
            "can_change_privacy": {
                "reason": "",
                "show_type": 2,
                "visibility_options": {
                    "visibility_available_for_ads": {
                        "reason": "",
                        "visibility_status": 0
                    },
                    "visibility_everyone": {
                        "reason": "",
                        "visibility_status": 1
                    },
                    "visibility_followers": {
                        "reason": "",
                        "visibility_status": 0
                    },
                    "visibility_friends": {
                        "reason": "",
                        "visibility_status": 1
                    },
                    "visibility_only_you": {
                        "reason": "",
                        "visibility_status": 1
                    }
                }
            },
            "can_delete": {
                "reason": "",
                "show_type": 2
            },
            "can_edit": {
                "reason": "",
                "show_type": 2
            },
            "can_edit_cover": {
                "reason": "",
                "show_type": 2
            },
            "can_pin": {
                "reason": "",
                "show_type": 2
            }
        },
        "play_addr": [
            "https://ejemplo.com/video.mp4?file_id=FILE_ID&signaturev3=SIGNATURE"
        ],
        "play_count": "0",
        "post_time": "1234567890",
        "schedule_time": "1234567890",
        "share_count": "0",
        "status": 102,
        "vid": "",
        "visibility": 1
    }
    // Agrega más objetos de video aquí con la misma estructura
]

// Función para convertir timestamp TikTok (segundos) a fecha legible en Colombia (GMT-5)
function formatDateColombia(unixSeconds) {
  if (!unixSeconds) return null;
  const date = new Date(parseInt(unixSeconds) * 1000);

  // Ajuste a GMT-5
  const offset = -5 * 60; // Colombia UTC-5 en minutos
  const localTime = new Date(date.getTime() + offset * 60 * 1000);

  // Formato YYYY-MM-DD HH:MM:SS
  const yyyy = localTime.getUTCFullYear();
  const mm = String(localTime.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(localTime.getUTCDate()).padStart(2, '0');
  const hh = String(localTime.getUTCHours()).padStart(2, '0');
  const min = String(localTime.getUTCMinutes()).padStart(2, '0');
  const ss = String(localTime.getUTCSeconds()).padStart(2, '0');

  return `${yyyy}-${mm}-${dd} ${hh}:${min}:${ss}`;
}

// Extraer información
const result = videos
  .map(v => ({
    description: v.desc,
    post_time: formatDateColombia(v.post_time),
    create_time: formatDateColombia(v.create_time),
    duration_seconds: v.duration || null,
    likes: parseInt(v.like_count || 0),
    views: parseInt(v.play_count || 0)
  }));

// Imprimir JSON
console.log(JSON.stringify(result, null, 2));

