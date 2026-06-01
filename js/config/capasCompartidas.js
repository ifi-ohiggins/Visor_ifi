/**
 * Configuraciones de capas compartidas entre todos los temas.
 * Centraliza la definición de capas transversales como lí­mite comunal y toponimia
 * para eliminar duplicación en los 6 archivos de configuración de tema.
 * @module config/capasCompartidas
 */

export const CAPA_LIMITE_COMUNAL = {
  url: "limite_comunal_linea.geojson",
  type: "line",
  nombrePersonalizado: "Limite Comunal",
  atributo: "REGION",
  colores: {
    6: "#ff7f00",
  },
  popupCampos: ["NOM_COMUNA", "NOM_PROVIN", "NOM_REGION"],
  alias: {
    NOM_COMUNA: "Comuna",
    NOM_PROVIN: "Provincia",
    NOM_REGION: "Region",
  },
  estiloBase: {
    color: "#2d3436",
    weight: 2,
    fillOpacity: 0,
  },
};

export const CAPA_TOPONIMIA = {
  url: "toponimia.geojson",
  type: "point",
  atributo: "place",
  nombrePersonalizado: "Toponimia",
  iconos: {
    "village": "localidad.webp",
  },
  estiloAlternativo: {
    color: "#FF6B6B",
    fillColor: "#FF6B6B",
    radius: 4,
    weight: 1,
    fillOpacity: 0.8,
  },
  popupCampos: ["name"],
  alias: {
    name: "Nombre",
  },
  etiquetas: {
    campo: "name",
    estilo: {
      color: "#000000",
      fontSize: "9px",
      fontFamily: "Arial, sans-serif",
      bufferColor: "#88304E",
      bufferWidth: 0.3,
      offsetY: -20,
    },
  },
};

/**
 * Nombres de las capas compartidas que todos los temas deben incluir en sus arrays capas[]
 * y en el grupo "contexto" (si existe).
 */
export const NOMBRES_CAPAS_COMPARTIDAS = ["limite_comunal_linea", "toponimia"];

/**
 * Devuelve las entradas de estilo para las capas compartidas
 * @returns {{ [capaNombre: string]: object }}
 */
export function getEstilosCompartidos() {
  return {
    limite_comunal_linea: CAPA_LIMITE_COMUNAL,
    toponimia: CAPA_TOPONIMIA,
  };
}
