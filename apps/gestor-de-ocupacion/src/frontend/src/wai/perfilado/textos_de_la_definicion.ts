/**
 * Profiling module — the Definition's texts in EACH language of the app (SCAFFOLD: yours to fill, never overwritten).
 *
 * The task and profile names come from the Definition in its primary language; the screens show them through these
 * keys, per language code (the app's i18n codes: `es`, `en`…):
 *
 *   def_tarea_<task id>_corto   the task's SHORT name (2-6 words) — in EVERY language, the primary one too: it is the
 *                               row of «What each one can do»; without it the sentence is cut
 *   def_tarea_<task id>         the whole sentence (`que`)            — in every language but the primary one
 *   def_rol_<profile id>        the profile's name                    — in every language but the primary one
 *   def_rol_<profile id>_quien  who the profile is for (if it has one) — in every language but the primary one
 *   def_organizaciones          the setting `nombre_organizacion`     — in every language but the primary one
 *
 * `modulos.py comprobar` FAILS while one is missing and names it. Keep the shape: after the `=` there is ONLY a JSON
 * object (double quotes, no comments, no trailing commas) — the verifier reads it as JSON.
 */
export const TEXTOS_DE_LA_DEFINICION: Record<string, Record<string, string>> = {
  "es": {
    "def_tarea_CAP-1_corto": "Ver ocupación y reservas",
    "def_tarea_CAP-2_corto": "Proponer una reubicación",
    "def_tarea_CAP-3_corto": "Aprobar movimientos",
    "def_tarea_CAP-4_corto": "Cargar datos de ejemplo",
    "def_tarea_CAP-5_corto": "Gestionar reservas"
  },
  "en": {
    "def_tarea_CAP-1": "Review tonight's occupancy, rooms, rooms out of service and bookings at each hotel; see guests currently staying across the chain and receive a clear overbooking alert.",
    "def_tarea_CAP-1_corto": "Review occupancy and bookings",
    "def_tarea_CAP-2": "Compare chain hotels by available rooms, distance from Valencia city centre and rate difference, and propose a guest relocation with a reason.",
    "def_tarea_CAP-2_corto": "Propose a relocation",
    "def_tarea_CAP-3": "Review and approve relocation proposals, and see who proposed and approved each move and when.",
    "def_tarea_CAP-3_corto": "Approve guest moves",
    "def_tarea_CAP-4": "Load sample data for the five hotels from Occupancy when the application has no data.",
    "def_tarea_CAP-4_corto": "Load sample data",
    "def_tarea_CAP-5": "Manage hotel bookings: create a stay, change its dates or room, and cancel it while preserving its audit details.",
    "def_tarea_CAP-5_corto": "Manage bookings",
    "def_rol_direccion": "Management",
    "def_rol_direccion_quien": "Hotel management",
    "def_rol_recepcion": "Reception",
    "def_rol_recepcion_quien": "Hotel reception staff",
    "def_rol_consulta": "Read-only",
    "def_rol_consulta_quien": "People who only need to view the information"
  },
  "pt": {
    "def_tarea_CAP-1": "Consultar a ocupação desta noite, os quartos, os quartos fora de serviço e as reservas de cada hotel; ver os hóspedes alojados em toda a cadeia e receber um aviso claro de sobrelotação.",
    "def_tarea_CAP-1_corto": "Consultar ocupação e reservas",
    "def_tarea_CAP-2": "Comparar os hotéis da cadeia pelo número de quartos disponíveis, distância do centro de Valência e diferença de tarifa, e propor a realocação de um hóspede com o respetivo motivo.",
    "def_tarea_CAP-2_corto": "Propor uma realocação",
    "def_tarea_CAP-3": "Rever e aprovar propostas de realocação e consultar quem propôs e aprovou cada movimento e quando.",
    "def_tarea_CAP-3_corto": "Aprovar movimentos",
    "def_tarea_CAP-4": "Carregar os dados de exemplo dos cinco hotéis a partir de Ocupação quando a aplicação está vazia.",
    "def_tarea_CAP-4_corto": "Carregar dados de exemplo",
    "def_tarea_CAP-5": "Gerir as reservas dos hotéis: criar uma estadia, alterar as datas ou o quarto e cancelá-la preservando o respetivo registo.",
    "def_tarea_CAP-5_corto": "Gerir reservas",
    "def_rol_direccion": "Direção",
    "def_rol_direccion_quien": "Direção dos hotéis",
    "def_rol_recepcion": "Receção",
    "def_rol_recepcion_quien": "Receção dos hotéis",
    "def_rol_consulta": "Consulta",
    "def_rol_consulta_quien": "Pessoas que só precisam de consultar a informação"
  }
}
