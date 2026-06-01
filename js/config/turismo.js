import { getEstilosCompartidos } from "./capasCompartidas.js";
const turismoConfig = {
  capas: ["turismo_infraestructura", "turismo_zoit", "turismo_rutas_patrimoniales", "turismo_atractivos_turisticos", "turismo_snaspe", "turismo_monumentos_nacionales", "limite_comunal_linea", "toponimia"],
  cargaInicial: {
    grupos: ["infraestructura"],
    capas: ["limite_comunal_linea"],
  },
  grupos: {
    infraestructura: {
      nombre: "Infraestructura Turística",
      capas: ["turismo_infraestructura", "turismo_rutas_patrimoniales", "turismo_atractivos_turisticos", "turismo_snaspe", "turismo_monumentos_nacionales", "turismo_zoit"],
    },
    contexto: {
      nombre: "Territorio",
      capas: ["limite_comunal_linea", "toponimia"],
    },
  },
  estilo: {
    turismo_snaspe: {
      url: 'turismo_snaspe.geojson',
      type: 'polygon', // Tipo de capa: point, line, polygon
      atributo: 'CATEGORIA', // Asegúrate de que este atributo exista en tu GeoJSON
      nombrePersonalizado: 'Sistema Nacional de Áreas Protegidas', // Nombre personalizado de la Capa
      colores: {
        'Reserva Nacional': '#00ca6cff'
      },
      popupCampos: ['NOMBRE_TOT', 'CATEGORIA', 'NOMBRE_UNI', 'REGION', 'CONDICION', 'DECRETO_VI', 'TIPO_DE_PR', 'Descripcion', 'Origen Dato'],
      alias: {
        'NOMBRE_TOT': 'Nombre',
        'CATEGORIA': 'Categoría',
        'NOMBRE_UNI': 'Nombre Unico',
        'REGION': 'Región',
        'CONDICION': 'Condición',
        'DECRETO_VI': 'Decreto Vigente',
        'TIPO_DE_PR': 'Tipo de Propiedad',
        'Descripcion': 'Descripción',
        'Origen Dato': 'Origen de la Información',
      },
      // Personalizar el color del borde y la transparencia
      estiloBase: {
        color: '#00ca6cff', // Color del borde
        weight: 1, // Grosor del borde
        fillOpacity: 0.5
      },
    },
    turismo_zoit: {
      url: 'turismo_zoit.geojson',
      type: 'polygon',
      atributo: 'fid',
      nombrePersonalizado: 'Zonas de Interés Turístico - ZOIT',
      colores: {
        '16': '#b62400ff'
      },
      popupCampos: ['nombre_zoit', 'region', 'ha', 'Decreto', 'Descripcion', 'Origen Data'],
      alias: {
        'nombre_zoit': 'Nombre de la ZOIT',
        'region': 'Región',
        'ha': 'Superficie en Hectáreas',
        'Decreto': 'Decreto Vigente',
        'Descripcion': 'Descripción',
        'Origen Data': 'Origen de la Información',
      },
      // Personalizar el color del borde y la transparencia
      estiloBase: {
        color: '#b62400ff', // Color del borde
        weight: 1, // Grosor del borde
        fillOpacity: 0.8
      },
    },
    turismo_monumentos_nacionales: {
      url: 'turismo_monumentos_nacionales.geojson',
      type: 'polygon', // Tipo de capa: point, line, polygon
      atributo: 'categoria', // Asegúrate de que este atributo exista en tu GeoJSON
      nombrePersonalizado: 'Monumentos Nacionales', // Nombre personalizado de la Capa
      colores: {
        'Santuario de la Naturaleza': '#19811fff',
        'Monumento Histórico': '#ffed89ff',
        'Zona Típica o Pintoresca': '#7C4585',
      },
      popupCampos: ['nombre', 'comuna', 'provincia', 'categoria', 'codigo', 'SUPERFIC_1', 'tipo_decre', 'num_dec', 'fch_dec', 'Descripcion', 'Origen Data'],
      alias: {
        'nombre': 'Nombre',
        'comuna': 'Comuna',
        'provincia': 'Provincia',
        'categoria': 'Categoría',
        'codigo': 'Código del Monumento',
        'SUPERFIC_1': 'Superficie en Hectáreas',
        'tipo_decre': 'Tipo de Decreto',
        'num_dec': 'Número del Decreto',
        'fch_dec': 'Fecha del Decreto',
        'Descripcion': 'Descripción',
        'Origen Data': 'Origen de la Información',
      },
      // Personalizar el color del borde y la transparencia
      estiloBase: {
        color: '#7C4585', // Color del borde
        weight: 1, // Grosor del borde
        // Opacity: sirve para darle transparencia a las lineas
        fillOpacity: 0.5 // Transparencia del relleno
      }
    },
    turismo_rutas_patrimoniales: {
      url: 'turismo_rutas_patrimoniales.geojson',
      type: 'line', // Tipo de capa: point, line, polygon
      atributo: 'NOM_RUTA', // Asegúrate de que este atributo exista en tu GeoJSON
      nombrePersonalizado: 'Rutas Patrimoniales', // Nombre personalizado de la Capa
      colores: {
        'CAMINO REAL DE LA COSTA. Huellas Coloniales': '#FF6B6B',
        'CAMINO DEL CENTRO. Del Corregimiento de Colchagua': '#4ECDC4',
        'CAMINO REAL DE LA FRONTERA. Tradición Colonial': '#C7F464',
      },
      estiloAlternativo: {
        color: '#FF6B6B', // Color del borde del punto
        fillColor: '#FF6B6B', // Color de relleno del punto
        radius: 5, // Radio del punto
        weight: 1, // Grosor del borde del punto
        fillOpacity: 0.8 // Transparencia del relleno del punto
      },
      popupCampos: [
        'NOM_RUTA',
        'CIRCUITO',
        'Descripcion',
        'Origen Data',
      ],
      alias: {
        'NOM_RUTA': 'Nombre Ruta',
        'CIRCUITO': 'Circuito',
        'Descripcion': 'Descripcion',
        'Origen Data': 'Origen Data',
      }
    },
    turismo_infraestructura: {
      url: 'turismo_sernatur.geojson',
      type: 'point', // Tipo de capa: point, line, polygon
      atributo: 'Clasificacion', // Asegúrate de que este atributo exista en tu GeoJSON
      nombrePersonalizado: 'Infraestructura Turística', // Nombre personalizado de la Capa
      iconos: {
        'Actividades artísticas, de entretenimiento y recreación': 'turismo_aventura.webp',
        'Actividades de servicios administrativos': 'turismo_OtrosTurismo.webp',
        'Alojamiento y servicios de comida': 'turismo_camping.webp',
        'Comercio al por mayor y al por menor': 'turismo_manualidades.webp',
        'Transporte y almacenamiento': 'turismo_nautico.webp',
      },
      estiloAlternativo: {
        color: '#FF6B6B', // Color del borde del punto
        fillColor: '#FF6B6B', // Color de relleno del punto
        radius: 5, // Radio del punto
        weight: 1, // Grosor del borde del punto
        fillOpacity: 0.8 // Transparencia del relleno del punto
      },
      popupCampos: [
        'Nombre',
        'Comuna',
        'Localidad',
        'Direccion',
        'Telefono',
        'Email',
        'Web',
        'Tipo',
        'Clasificacion',
        'Inspeccion',
        'Certificaciones',
        'Registro',
        'Link Ficha',
        'Nota',
        'Origen Data',
      ],
      alias: {
        'Nombre': 'Nombre',
        'Comuna': 'Comuna',
        'Localidad': 'Localidad',
        'Direccion': 'Direccion',
        'Telefono': 'Telefono',
        'Email': 'Email',
        'Web': 'Sitio Web',
        'Tipo': 'Tipo',
        'Clasificacion': 'Clasificacion',
        'Inspeccion': 'Cumple Inspección',
        'Certificaciones': 'Certificaciones',
        'Registro': 'Cumple Registro',
        'Link Ficha': 'Link Sernatur',
        'Nota': 'Nota',
        'Origen Data': 'Origen de la Información',
      }
    },
    turismo_atractivos_turisticos: {
      url: 'turismo_atractivos_turisticos.geojson',
      type: 'point', // Tipo de capa: point, line, polygon
      atributo: 'TIPO', // Asegúrate de que este atributo exista en tu GeoJSON
      nombrePersonalizado: 'Atractivos Turísticos', // Nombre personalizado de la Capa
      iconos: {
        'ARTESANÍA TRADICIONAL': 'turismo_alfareria.webp',
        'ALTA MONTAÑA Y CORDILLERA': 'turismo_montaña.webp',
        'ARQUITECTURA POPULAR ESPONTÁNEA': 'turismo_areamarina.webp',
        'ÁREA PROTEGIDA Y LUGARES DE OBSERVACIÓN DE FLORA Y FAUNA': 'turismo_areasilvestre.webp',
        'ARTÍSTICOS': 'turismo_arquitectura.webp',
        'CENTRO CIENTÍFICO': 'turismo_carnaval.webp',
        'COSTA': 'turismo_casas.webp',
        'CENTRO DE JUEGOS DE AZAR': 'turismo_casino.webp',
        'CENTRO COMERCIAL': 'turismo_centro_comercial.webp',
        'DESARROLLO URBANO': 'turismo_cerro.webp',
        'CUERPOS Y CURSOS DE AGUA': 'turismo_ciudad.webp',
        'CURTIEMBRE Y TALABARTERÍA': 'turismo_curtiembre.webp',
        'EVENTOS MISCELÁNEOS': 'turismo_danza.webp',
        'EVENTO GASTRONÓMICO': 'turismo_evento_gastronomico.webp',
        'DEPORTIVOS': 'turismo_evento_deportivo.webp',
        'EXPLOTACIÓN AGROPECUARIA': 'turismo_agropecuaria.webp',
        'EXPLOTACIÓN INDUSTRIAL': 'turismo_explotacion_industrial.webp',
        'EXPLOTACIÓN MINERA': 'turismo_explotacion_minera.webp',
        'FERIAS Y MERCADOS': 'turismo_ferias_mercados.webp',
        'GRUTA O CAVERNA': 'turismo_gruta_caverna.webp',
        'LUGAR DE INTERÉS GEOLÓGICO Y PALEONTOLÓGICO': 'turismo_geopaleo.webp',
        'LUGAR O SITIO HISTÓRICO': 'turismo_peninsula.webp',
        'MANIFESTACIONES RELIGIOSAS Y CREENCIAS POPULARES': 'turismo_fiesta_religiosa.webp',
        'MONTAÑA': 'turismo_montaña.webp',
        'MUSEO Y SALA DE EXPOSICIÓN MUSEOGRÁFICA': 'turismo_museo.webp',
        'OBRAS DE ARTE Y TÉCNICA': 'turismo_obras_arte.webp',
        'OTROS CIRCUITOS TURÍSTICOS': 'turismo_circuitos_turisticos.webp',
        'OTROS LUGAR ESPARCIMIENTO': 'turismo_lugar_esparcimiento.webp',
        'OTROS REALIZACIONES TÉCNICAS': 'turismo_playa.webp',
        'PLANICIE': 'turismo_pueblo.webp',
        'RUINA O LUGAR ARQUEOLÓGICO': 'turismo_ruina.webp',
        'RUTA Y CIRCUITO': 'turismo_isla.webp',
        'TERMA': 'turismo_valle.webp',
      },
      estiloAlternativo: {
        color: '#FF6B6B', // Color del borde del punto
        fillColor: '#FF6B6B', // Color de relleno del punto
        radius: 5, // Radio del punto
        weight: 1, // Grosor del borde del punto
        fillOpacity: 0.8 // Transparencia del relleno del punto
      },
      popupCampos: [
        'NOMBRE',
        'DESCRIPCIO',
        'CATEGORIA',
        'JERARQUIA',
        'TIPO',
        'SUBTIPO',
        'LOCALIDAD',
        'ADMINISTRA',
        'ESTACIONAL',
        'USO_TUR',
        'DEMANDA',
        'SERVICIOS',
        'ESTADO',
        'Descripcion',
        'Origen Data'
      ],
      alias: {
        'NOMBRE': 'Nombre',
        'DESCRIPCIO': 'Descripcion',
        'CATEGORIA': 'Categoria',
        'JERARQUIA': 'Jerarquia',
        'TIPO': 'Tipo',
        'SUBTIPO': 'Subtipo',
        'LOCALIDAD': 'Localidad',
        'ADMINISTRA': 'Administracion',
        'ESTACIONAL': 'Estacionalidad',
        'USO_TUR': 'Uso Turistico',
        'DEMANDA': 'Demanda',
        'SERVICIOS': 'Servicios',
        'ESTADO': 'Estado',
        'Descripcion': 'Sobre el Catastro',
        'Origen Data': 'Origen de la Data'
      }
    },
    ...getEstilosCompartidos(),
  },
  leyenda: {},
};

export default turismoConfig;
