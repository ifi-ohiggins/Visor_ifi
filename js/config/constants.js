export const MAP_CONFIG = {
    DEFAULT_CENTER: [-27.4539, -70.0727],
    DEFAULT_ZOOM: 7,
    CONTAINER_ID: "map",
    MIN_ZOOM: 1,
    MAX_ZOOM: 18,
    PREFER_CANVAS: true,
};

export const RESPONSIVE = {
    MOBILE_BREAKPOINT: 769,
    TABLET_BREAKPOINT: 1024,
};

export const POPUP_CONFIG = {
    TITLE_FONT_SIZE: 12,
    CONTENT_FONT_SIZE: 10,
    LABEL_FONT_SIZE: 10,
    MIN_WIDTH: 180,
    MAX_WIDTH: 300,
    MAX_HEIGHT: 300,
};

export const LABEL_CONFIG = {
    DEFAULT_FONT_SIZE: 9,
    DEFAULT_FONT_FAMILY: "Arial, sans-serif",
    DEFAULT_FONT_WEIGHT: "normal",
    DEFAULT_BUFFER_COLOR: "#ffffff",
    DEFAULT_BUFFER_WIDTH: 2,
    DEFAULT_OFFSET_X: 0,
    DEFAULT_OFFSET_Y: 0,
};

export const TIMING = {
    SIDEBAR_UPDATE_DELAY: 100,
    NETWORK_TIMEOUT: 30000,
    RESIZE_DEBOUNCE: 120,
};

export const PATHS = {
    GEOJSON_BASE: "./geojson/",
    ICONS_BASE: "./assets/icons/",
    IMAGES_BASE: "./assets/img/",
};

export const DOM_IDS = {
    LEFT_SIDEBAR: "leftSidebar",
    RIGHT_SIDEBAR: "rightSidebar",
    SIDEBAR_LAYERS: "sidebar-layers",
    SIDEBAR_LAYERS_MOBILE: "sidebar-layers-mobile",
    SIDEBAR_BASE_LAYERS: "sidebar-base-layers",
    SIDEBAR_BASE_LAYERS_MOBILE: "sidebar-base-layers-mobile",
    SIDEBAR_LEGEND: "sidebar-legend",
    TOGGLE_LEFT_SIDEBAR: "toggleLeftSidebarBtn",
    TOGGLE_RIGHT_SIDEBAR: "toggleRightSidebarBtn",
    CLOSE_LEFT_SIDEBAR: "closeLeftSidebarBtn",
    CLOSE_RIGHT_SIDEBAR: "closeRightSidebarBtn",
};

export const DOM_PREFIXES = {
    LAYER_CHECKBOX: "capa-",
    LAYER_CHECKBOX_MOBILE: "capa-mobile-",
    DIMENSION_SWITCH: "dimension-switch-",
    GRUPO_SWITCH: "grupo-switch-",
    COLLAPSE_DIMENSION: "collapse-",
    COLLAPSE_GRUPO: "collapse-grupo-",
    BTN_COLLAPSE_GRUPO: "btn-collapse-grupo-",
    BTN_COLLAPSE_DIMENSION: "btn-collapse-"
};

export const CSS_CLASSES = {
    OPEN: "open",
    ACTIVE: "active",
    COLLAPSED: "collapsed",
    DIMENSION_GROUP: "dimension-group",
    DIMENSION_ACTIVE: "dimension-active",
    LAYER_ITEM: "layer-item",
    D_NONE: "d-none",
    MB_3: "mb-3",
};

export const DEFAULT_THEME = "agua";

export const LOG_CONFIG = {
    ENABLE_DEBUG: true,
    ENABLE_PRODUCTION_LOGS: false,
};

/**
 * Configuración del renderer WebGL (Leaflet.glify)
 *
 * USE_GLIFY_RENDERER: activa/desactiva el renderer WebGL globalmente.
 *   false = toda la app usa L.geoJson (modo legacy).
 *
 * GLIFY_TYPES: tipos de geometría que usan glify.
 *   Solo 'polygon' está habilitado — las líneas usan L.geoJson (SVG).
 *   Razón: glify crea un canvas WebGL independiente por capa; para líneas
 *   el costo de contexto WebGL supera la ganancia, y SVG las renderiza
 *   de forma más confiable (z-index correcto, anti-aliasing, estilos CSS).
 *   Los puntos siempre usan L.geoJson (íconos, cluster, heatmap).
 */
export const GLIFY_CONFIG = {
    USE_GLIFY_RENDERER: true,
    GLIFY_TYPES: ['polygon'],
};
