import type { PublicProduct as Product } from "./cms-types";
import { getPublicContent } from "./cms-store";
import {
  certificateImages,
  inspectionReports,
  maintenanceManuals,
  manualHighlights,
  resourceOverview,
  type CertificateImage,
  type MaintenanceManual,
  type ResourceLink
} from "./resources";

export const locales = ["fr", "es", "ru"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function localizedPath(locale: Locale, path: string) {
  if (path === "/") {
    return `/${locale}`;
  }

  return `/${locale}${path}`;
}

type ProductTranslation = Pick<Product, "name" | "category" | "agent" | "format" | "summary" | "rating">;

const productTranslations: Record<Locale, Record<string, ProductTranslation>> = {
  fr: {
    "portable-dry-powder": {
      name: "Extincteur portable à poudre ABC",
      category: "Série portable",
      agent: "Poudre ABC",
      format: "Portable",
      summary:
        "Extincteurs compacts à poudre ABC pour bâtiments commerciaux, entrepôts, véhicules et programmes distributeurs.",
      rating: "1A21BCE à 4A144BCE"
    },
    "wheeled-dry-powder": {
      name: "Extincteur sur roues à poudre ABC",
      category: "Série sur roues",
      agent: "Poudre ABC",
      format: "Sur roues",
      summary:
        "Unités mobiles de grande capacité pour dépôts de carburant, ateliers, plateformes logistiques et zones à risque élevé.",
      rating: "6A183BCE à 10A233BCE"
    },
    "suspended-dry-powder": {
      name: "Dispositif d'extinction suspendu à poudre ABC",
      category: "Série automatique",
      agent: "Poudre ABC",
      format: "Suspendu",
      summary:
        "Protection automatique au plafond pour locaux électriques non surveillés et zones compactes à risque.",
      rating: "Protection d'armoires et de locaux techniques"
    },
    "portable-co2": {
      name: "Extincteur portable au dioxyde de carbone",
      category: "Série portable",
      agent: "CO2",
      format: "Portable",
      summary:
        "Extincteurs CO2 sans résidu pour tableaux électriques, équipements de précision, laboratoires et bureaux.",
      rating: "Scénarios électriques et feux de liquides"
    },
    "wheeled-co2": {
      name: "Extincteur CO2 sur roues",
      category: "Série sur roues",
      agent: "CO2",
      format: "Sur roues",
      summary:
        "Capacité mobile au CO2 pour ateliers, postes électriques, groupes électrogènes et installations techniques.",
      rating: "Grandes zones électriques et mécaniques"
    },
    "portable-water-based": {
      name: "Extincteur portable à agent aqueux",
      category: "Série portable",
      agent: "Agent aqueux",
      format: "Portable",
      summary:
        "Extincteurs à agent aqueux pour sécurité courante des bâtiments et programmes plus responsables.",
      rating: "Classe A et certains feux de liquides"
    },
    "wheeled-water-based": {
      name: "Extincteur à agent aqueux sur roues",
      category: "Série sur roues",
      agent: "Agent aqueux",
      format: "Sur roues",
      summary:
        "Capacité mobile à agent aqueux pour usines, entrepôts, sites publics et équipes d'urgence.",
      rating: "Protection de grandes charges de feu de classe A"
    }
  },
  es: {
    "portable-dry-powder": {
      name: "Extintor portátil de polvo ABC",
      category: "Serie portátil",
      agent: "Polvo ABC",
      format: "Portátil",
      summary:
        "Extintores compactos de polvo ABC para edificios comerciales, almacenes, vehículos y programas de distribución.",
      rating: "1A21BCE a 4A144BCE"
    },
    "wheeled-dry-powder": {
      name: "Extintor de polvo ABC sobre ruedas",
      category: "Serie sobre ruedas",
      agent: "Polvo ABC",
      format: "Sobre ruedas",
      summary:
        "Unidades móviles de alta capacidad para depósitos de combustible, plantas de producción, logística y zonas de alto riesgo.",
      rating: "6A183BCE a 10A233BCE"
    },
    "suspended-dry-powder": {
      name: "Dispositivo suspendido de extinción con polvo ABC",
      category: "Serie automática",
      agent: "Polvo ABC",
      format: "Suspendido",
      summary:
        "Protección automática de techo para salas eléctricas sin supervisión y zonas compactas de riesgo.",
      rating: "Protección de armarios y salas técnicas"
    },
    "portable-co2": {
      name: "Extintor portátil de dióxido de carbono",
      category: "Serie portátil",
      agent: "CO2",
      format: "Portátil",
      summary:
        "Unidades de CO2 sin residuos para cuadros eléctricos, equipos de precisión, laboratorios y oficinas.",
      rating: "Escenarios eléctricos y fuegos de líquidos"
    },
    "wheeled-co2": {
      name: "Extintor de CO2 sobre ruedas",
      category: "Serie sobre ruedas",
      agent: "CO2",
      format: "Sobre ruedas",
      summary:
        "Capacidad móvil de CO2 para talleres, subestaciones, salas de generadores e instalaciones técnicas.",
      rating: "Grandes áreas eléctricas y mecánicas"
    },
    "portable-water-based": {
      name: "Extintor portátil de agente acuoso",
      category: "Serie portátil",
      agent: "Agente acuoso",
      format: "Portátil",
      summary:
        "Extintores de agente acuoso para seguridad diaria en edificios y programas con enfoque ambiental.",
      rating: "Clase A y determinados fuegos de líquidos"
    },
    "wheeled-water-based": {
      name: "Extintor de agente acuoso sobre ruedas",
      category: "Serie sobre ruedas",
      agent: "Agente acuoso",
      format: "Sobre ruedas",
      summary:
        "Capacidad móvil de agente acuoso para fábricas, almacenes, instalaciones públicas y equipos de emergencia.",
      rating: "Protección de grandes cargas de fuego clase A"
    }
  },
  ru: {
    "portable-dry-powder": {
      name: "Переносной порошковый огнетушитель ABC",
      category: "Переносная серия",
      agent: "Порошок ABC",
      format: "Переносной",
      summary:
        "Компактные порошковые огнетушители ABC для коммерческих зданий, складов, транспорта и дистрибьюторских программ.",
      rating: "от 1A21BCE до 4A144BCE"
    },
    "wheeled-dry-powder": {
      name: "Передвижной порошковый огнетушитель ABC",
      category: "Передвижная серия",
      agent: "Порошок ABC",
      format: "Передвижной",
      summary:
        "Огнетушители большой емкости для топливных складов, производственных участков, логистики и зон повышенного риска.",
      rating: "от 6A183BCE до 10A233BCE"
    },
    "suspended-dry-powder": {
      name: "Подвесное порошковое устройство пожаротушения ABC",
      category: "Автоматическая серия",
      agent: "Порошок ABC",
      format: "Подвесной",
      summary:
        "Потолочная автоматическая защита для электрических помещений без постоянного персонала и компактных зон риска.",
      rating: "Защита шкафов и технических помещений"
    },
    "portable-co2": {
      name: "Переносной углекислотный огнетушитель",
      category: "Переносная серия",
      agent: "CO2",
      format: "Переносной",
      summary:
        "Огнетушители CO2 без остатка для электрических щитов, точного оборудования, лабораторий и офисов.",
      rating: "Электрооборудование и пожары жидкостей"
    },
    "wheeled-co2": {
      name: "Передвижной углекислотный огнетушитель",
      category: "Передвижная серия",
      agent: "CO2",
      format: "Передвижной",
      summary:
        "Мобильная емкость CO2 для цехов, подстанций, генераторных и технических объектов.",
      rating: "Крупные электрические и механические зоны"
    },
    "portable-water-based": {
      name: "Переносной водный огнетушитель",
      category: "Переносная серия",
      agent: "Водный состав",
      format: "Переносной",
      summary:
        "Водные огнетушители для повседневной безопасности зданий и экологически ориентированных программ.",
      rating: "Класс A и отдельные пожары жидкостей"
    },
    "wheeled-water-based": {
      name: "Передвижной водный огнетушитель",
      category: "Передвижная серия",
      agent: "Водный состав",
      format: "Передвижной",
      summary:
        "Мобильная водная емкость для заводов, складов, общественных объектов и аварийных команд.",
      rating: "Защита больших пожарных нагрузок класса A"
    }
  }
};

export const dictionaries = {
  fr: {
    localeName: "Français",
    nav: {
      home: "Accueil",
      products: "Produits",
      capabilities: "Capacités",
      resources: "Ressources",
      inquiry: "Demande",
      requestQuote: "Demander un devis"
    },
    footer: {
      source: "Source produit originale",
      contact: "Contacter le service achats"
    },
    productFields: {
      category: "Catégorie",
      agent: "Agent",
      format: "Format",
      models: "Modèles",
      standards: "Normes",
      temperature: "Température",
      pressure: "Pression",
      charge: "Charge",
      rating: "Classement",
      details: "Détails",
      quote: "Devis",
      source: "Détail source",
      requestQuote: "Demander un devis",
      viewProduct: "Voir le produit",
      allProducts: "Voir tous les produits"
    },
    home: {
      eyebrow: "Sécurité incendie industrielle",
      title: "Fabrication d'extincteurs pour les achats B2B mondiaux",
      intro:
        "Hebei Tezhi Fire Fighting Equipment Co., Ltd. fournit des extincteurs à poudre, CO2, agent aqueux et sur roues pour distributeurs, projets industriels et programmes de sécurité.",
      explore: "Explorer le catalogue",
      source: "Voir le profil source",
      verified: "Données produit vérifiées",
      metrics: ["Familles de produits", "Normes référencées", "Prêt pour distributeurs", "Flux de devis"],
      catalogLabel: "Catalogue technique",
      catalogTitle: "Familles de produits extincteurs",
      catalogText:
        "Les catégories et visuels sont structurés pour les acheteurs export à partir du profil Tezhi fourni.",
      filtersTitle: "Filtres d'achat",
      suppressionAgent: "Agent extincteur",
      format: "Format",
      sendRequirement: "Envoyer le besoin",
      certified: "Catégorie certifiée",
      models: "Modèles",
      standard: "Norme",
      charge: "Charge",
      quoteSeries: "Demander cette série",
      viewDetails: "Voir les détails",
      capabilityLabel: "Capacité d'entreprise",
      capabilityTitle: "Pensé pour les acheteurs techniques, pas pour une navigation grand public",
      capabilityText:
        "Le site conserve un style industriel: données techniques lisibles, blocs contrastés et chemins directs du catalogue à la demande.",
      capabilityItems: [
        ["Fabrication intégrée", "R&D, production, vente et service technique organisés pour l'approvisionnement incendie."],
        ["Qualité pilotée par inspection", "Les produits s'appuient sur les contrôles nationaux, inspections et exigences qualité."],
        ["Support export", "Catalogue structuré, synthèses de spécifications et parcours de demande pour acheteurs internationaux."]
      ],
      qualityLabel: "Contrôle qualité",
      qualityTitle: "Documents qualité et matrice de spécifications",
      qualityText:
        "Une vue orientée achat des normes produit et des documents attendus: certificats, rapports et manuels.",
      resourceTitle: "Centre de ressources acheteurs",
      inquiryLabel: "Portail de demande",
      inquiryTitle: "Envoyer une demande technique d'achat",
      directContact: "Contact direct",
      manufacturer: "Fabricant",
      b2bSupply: "Approvisionnement B2B",
      reports: "Rapports",
      manuals: "Manuels"
    },
    forms: {
      fullName: "Nom complet",
      fullNamePlaceholder: "Responsable achats",
      company: "Entreprise",
      companyPlaceholder: "Nom de l'organisation",
      email: "E-mail",
      country: "Pays / région",
      countryPlaceholder: "Marché de destination",
      productInterest: "Produit d'intérêt",
      selectProduct: "Sélectionner une famille de produits",
      quantity: "Quantité estimée",
      quantityPlaceholder: "Unités / conteneurs",
      requirement: "Exigence technique",
      requirementPlaceholder: "Modèles, certificats, emballage, marque, port de destination...",
      submit: "Envoyer la demande",
      interestedProduct: "Produit demandé"
    },
    inquiry: {
      eyebrow: "RFQ / Technique",
      title: "Demande d'équipement incendie",
      description:
        "Partagez modèles, quantités, emballage, marché de destination et exigences de certification pour un devis B2B structuré.",
      requestLabel: "Formulaire de demande",
      procurementTitle: "Détails d'achat",
      contactLabel: "Canal de contact",
      directTitle: "Contact direct usine"
    },
    productsPage: {
      title: "Catalogue industriel d'extincteurs",
      description:
        "Parcourez les familles Tezhi avec gammes de modèles, normes, charges et liens de référence.",
      eyebrow: "Catalogue / Export"
    },
    productDetail: {
      specRecord: "Fiche de spécification",
      technicalData: "Données techniques",
      recommendedLabel: "Produits recommandés",
      recommendedTitle: "Extincteurs associés",
      recommendedText:
        "Familles compatibles pour comparer agent, format de capacité et couverture d'achat."
    },
    about: {
      title: "Hebei Tezhi Fire Fighting Equipment Co., Ltd.",
      description:
        "Fabricant orienté technologie intégrant développement produit, production, vente et service technique.",
      eyebrow: "Usine / Qualité",
      profileLabel: "Profil entreprise",
      profileTitle: "Base de fabrication",
      profileText:
        "Basée dans la zone de développement économique de Hejian, Hebei, l'entreprise se concentre sur les produits d'extinction et les matériaux de protection incendie pour acheteurs commerciaux et industriels.",
      bullets: [
        "Intégration R&D, production, vente et service",
        "Positionnement qualité avec contrôles et inspections nationaux",
        "Catalogue préparé pour les achats internationaux"
      ],
      certifications: [
        "Certificats de qualification",
        "Rapports d'inspection",
        "Manuels d'utilisation et maintenance",
        "Examen des produits incendie par les autorités de gestion d'urgence",
        "Inspection de supervision qualité"
      ],
      imageLabel: "Image source",
      imageTitle: "Signal usine",
      certLabel: "Support certificats",
      certTitle: "Documents demandés par les acheteurs",
      resourcesLabel: "Ressources conformité",
      resourcesTitle: "Structure du centre documentaire",
      resourcesText:
        "Le centre sépare certificats, rapports indexés par modèle et manuels afin de vérifier les preuves par étape d'achat.",
      openResources: "Ouvrir les ressources"
    },
    resources: {
      title: "Centre de ressources techniques",
      description:
        "Certificats, rapports d'inspection et instructions d'utilisation/maintenance organisés pour les achats et la conformité.",
      eyebrow: "Docs / Conformité",
      architecture: "Architecture documentaire",
      verification: "Vérification acheteur en trois niveaux",
      verificationText:
        "Les acheteurs vérifient d'abord certificats société/produit, puis associent les rapports aux modèles et consultent les manuels de service.",
      stats: ["Images de certificats", "Index de rapports", "Catégories de manuels"],
      certificates: "Certificats de qualification",
      certificatesTitle: "Galerie de certificats",
      certificatesText:
        "Un tableau visuel des certificats pour accélérer la confiance acheteur.",
      viewLocalCertificates: "Voir les certificats locaux",
      reports: "Rapports d'inspection",
      reportsTitle: "Matrice de rapports par modèle",
      reportsText:
        "La structure par modèle aide les équipes achats à relier rapidement documents et SKU.",
      openReports: "Ouvrir les rapports source",
      manuals: "Utilisation et maintenance",
      manualsTitle: "Bibliothèque d'utilisation et maintenance",
      manualsText:
        "Les manuels affichent les instructions directement sur ce site pour le support après-vente.",
      viewManuals: "Voir les manuels",
      manualContents: "Contenu des manuels",
      typicalSections: "Sections typiques",
      viewSection: "Voir la section",
      source: "Source",
      localManual: "Manuel local",
      openCertificate: "Ouvrir",
      closePreview: "Fermer l'aperçu du certificat",
      previous: "Précédent",
      next: "Suivant"
    },
    resourceCards: [
      ["Certificats de qualification", "Certificats société et images 3C produits."],
      ["Rapports d'inspection", "Bibliothèque de rapports indexée par modèle pour les séries principales."],
      ["Manuels d'utilisation et maintenance", "Instructions regroupées par famille d'extincteurs."]
    ],
    manualHighlights: [
      "Présentation produit et scénarios d'application",
      "Structure principale et principe de fonctionnement",
      "Indicateurs techniques et paramètres de modèle",
      "Méthode d'utilisation et distance d'extinction",
      "Stockage, inspection, maintenance et retrait"
    ],
    manual: {
      englishManual: "Manuel technique",
      back: "Retour aux manuels",
      manualFile: "Fichier manuel",
      referencedStandards: "Normes référencées",
      operation: "Utilisation",
      operatingMethod: "Méthode d'utilisation",
      instruction: "Instruction",
      maintenance: "Maintenance",
      checks: "Contrôles de service et maintenance",
      safety: "Sécurité",
      safetyNotes: "Notes de sécurité importantes",
      type: "Type",
      useMaintenance: "Utilisation + maintenance"
    }
  },
  es: {
    localeName: "Español",
    nav: {
      home: "Inicio",
      products: "Productos",
      capabilities: "Capacidades",
      resources: "Recursos",
      inquiry: "Consulta",
      requestQuote: "Solicitar cotización"
    },
    footer: {
      source: "Fuente original del producto",
      contact: "Contactar compras"
    },
    productFields: {
      category: "Categoría",
      agent: "Agente",
      format: "Formato",
      models: "Modelos",
      standards: "Normas",
      temperature: "Temperatura",
      pressure: "Presión",
      charge: "Carga",
      rating: "Clasificación",
      details: "Detalles",
      quote: "Cotizar",
      source: "Detalle fuente",
      requestQuote: "Solicitar cotización",
      viewProduct: "Ver producto",
      allProducts: "Ver todos los productos"
    },
    home: {
      eyebrow: "Seguridad contra incendios industrial",
      title: "Fabricación de extintores para compras B2B globales",
      intro:
        "Hebei Tezhi Fire Fighting Equipment Co., Ltd. suministra extintores de polvo, CO2, agente acuoso y sobre ruedas para distribuidores, proyectos industriales y programas de seguridad.",
      explore: "Explorar catálogo",
      source: "Ver perfil fuente",
      verified: "Datos de producto verificados",
      metrics: ["Familias de productos", "Normas referenciadas", "Listo para distribuidores", "Flujo de cotización"],
      catalogLabel: "Catálogo técnico",
      catalogTitle: "Familias de extintores",
      catalogText:
        "Las categorías e imágenes se estructuran para compradores de exportación a partir del perfil Tezhi proporcionado.",
      filtersTitle: "Filtros de compra",
      suppressionAgent: "Agente extintor",
      format: "Formato",
      sendRequirement: "Enviar requerimiento",
      certified: "Categoría certificada",
      models: "Modelos",
      standard: "Norma",
      charge: "Carga",
      quoteSeries: "Cotizar esta serie",
      viewDetails: "Ver detalles",
      capabilityLabel: "Capacidad empresarial",
      capabilityTitle: "Diseñado para compradores técnicos, no para navegación de consumo",
      capabilityText:
        "El sitio mantiene un estilo industrial con datos técnicos claros, bloques de alto contraste y acceso directo del catálogo a la consulta.",
      capabilityItems: [
        ["Fabricación integrada", "I+D, producción, ventas y servicio técnico para suministro contra incendios."],
        ["Calidad basada en inspección", "Productos organizados alrededor de revisión nacional, inspección y disciplina de calidad."],
        ["Soporte de compras de exportación", "Catálogo estructurado, resúmenes técnicos y ruta de consulta para compradores internacionales."]
      ],
      qualityLabel: "Control de calidad",
      qualityTitle: "Documentos de calidad y matriz de especificaciones",
      qualityText:
        "Vista orientada a compras de normas de producto y documentos esperados: certificados, informes y manuales.",
      resourceTitle: "Centro de recursos del comprador",
      inquiryLabel: "Portal de consulta",
      inquiryTitle: "Enviar una solicitud técnica de compra",
      directContact: "Contacto directo",
      manufacturer: "Fabricante",
      b2bSupply: "Suministro B2B",
      reports: "Informes",
      manuals: "Manuales"
    },
    forms: {
      fullName: "Nombre completo",
      fullNamePlaceholder: "Responsable de compras",
      company: "Empresa",
      companyPlaceholder: "Nombre de la organización",
      email: "Correo electrónico",
      country: "País / región",
      countryPlaceholder: "Mercado de destino",
      productInterest: "Producto de interés",
      selectProduct: "Seleccionar familia de producto",
      quantity: "Cantidad estimada",
      quantityPlaceholder: "Unidades / contenedores",
      requirement: "Requisito técnico",
      requirementPlaceholder: "Modelos, certificaciones, embalaje, marca, puerto de destino...",
      submit: "Enviar requerimiento",
      interestedProduct: "Producto de interés"
    },
    inquiry: {
      eyebrow: "RFQ / Técnico",
      title: "Consulta de equipos contra incendios",
      description:
        "Comparta modelos objetivo, cantidades, embalaje, mercado de destino y requisitos de certificación para una cotización B2B estructurada.",
      requestLabel: "Formulario de solicitud",
      procurementTitle: "Detalles de compra",
      contactLabel: "Canal de contacto",
      directTitle: "Contacto directo con fábrica"
    },
    productsPage: {
      title: "Catálogo industrial de extintores",
      description:
        "Explore familias Tezhi con rangos de modelos, normas, volúmenes de carga y enlaces fuente.",
      eyebrow: "Catálogo / Exportación"
    },
    productDetail: {
      specRecord: "Registro de especificación",
      technicalData: "Datos técnicos",
      recommendedLabel: "Productos recomendados",
      recommendedTitle: "Extintores relacionados",
      recommendedText:
        "Familias relacionadas para comparar agente, formato de capacidad y cobertura de compra."
    },
    about: {
      title: "Hebei Tezhi Fire Fighting Equipment Co., Ltd.",
      description:
        "Fabricante orientado a tecnología que integra desarrollo de producto, producción, ventas y servicio técnico.",
      eyebrow: "Fábrica / Calidad",
      profileLabel: "Perfil de empresa",
      profileTitle: "Base de fabricación",
      profileText:
        "Ubicada en la Zona de Desarrollo Económico de Hejian, Hebei, la empresa se enfoca en productos y materiales de protección contra incendios para compradores comerciales e industriales.",
      bullets: [
        "Integración de I+D, producción, ventas y servicio",
        "Calidad posicionada alrededor de revisión e inspección nacional",
        "Estructura de catálogo preparada para compras internacionales"
      ],
      certifications: [
        "Certificados de calificación",
        "Informes de inspección",
        "Manuales de uso y mantenimiento",
        "Revisión de productos contra incendios por gestión de emergencias",
        "Inspección de supervisión de calidad"
      ],
      imageLabel: "Imagen fuente",
      imageTitle: "Señal de fábrica",
      certLabel: "Soporte de certificación",
      certTitle: "Documentos que solicitan los compradores",
      resourcesLabel: "Recursos de cumplimiento",
      resourcesTitle: "Estructura del centro documental",
      resourcesText:
        "El centro separa certificados, informes por modelo y manuales para revisar evidencias por etapa de compra.",
      openResources: "Abrir recursos"
    },
    resources: {
      title: "Centro de recursos técnicos",
      description:
        "Certificados, informes de inspección e instrucciones de uso/mantenimiento organizados para compras y cumplimiento.",
      eyebrow: "Docs / Cumplimiento",
      architecture: "Arquitectura documental",
      verification: "Verificación del comprador en tres niveles",
      verificationText:
        "Los compradores verifican certificados, relacionan informes con modelos exactos y acceden a manuales de soporte posventa.",
      stats: ["Imágenes de certificados", "Índices de informes", "Categorías de manuales"],
      certificates: "Certificados de calificación",
      certificatesTitle: "Galería de certificados",
      certificatesText:
        "Tablero visual de certificados para comprobaciones rápidas de confianza.",
      viewLocalCertificates: "Ver certificados locales",
      reports: "Informes de inspección",
      reportsTitle: "Matriz de informes por modelo",
      reportsText:
        "La estructura por modelo ayuda a compras a relacionar documentos con SKU rápidamente.",
      openReports: "Abrir informes fuente",
      manuals: "Uso y mantenimiento",
      manualsTitle: "Biblioteca de uso y mantenimiento",
      manualsText:
        "Los manuales muestran instrucciones directamente en este sitio para programas posventa.",
      viewManuals: "Ver manuales",
      manualContents: "Contenido del manual",
      typicalSections: "Secciones típicas",
      viewSection: "Ver sección",
      source: "Fuente",
      localManual: "Manual local",
      openCertificate: "Abrir",
      closePreview: "Cerrar vista previa del certificado",
      previous: "Anterior",
      next: "Siguiente"
    },
    resourceCards: [
      ["Certificados de calificación", "Documentos de empresa e imágenes de certificado 3C del producto."],
      ["Informes de inspección", "Biblioteca indexada por modelo para series principales."],
      ["Manuales de uso y mantenimiento", "Instrucciones agrupadas por familia de extintores."]
    ],
    manualHighlights: [
      "Descripción del producto y escenarios aplicables",
      "Estructura principal y principio de funcionamiento",
      "Indicadores técnicos y parámetros de modelo",
      "Método de operación y distancia de extinción",
      "Almacenamiento, inspección, mantenimiento y retiro"
    ],
    manual: {
      englishManual: "Manual técnico",
      back: "Volver a manuales",
      manualFile: "Archivo manual",
      referencedStandards: "Normas referenciadas",
      operation: "Operación",
      operatingMethod: "Método de operación",
      instruction: "Instrucción",
      maintenance: "Mantenimiento",
      checks: "Controles de servicio y mantenimiento",
      safety: "Seguridad",
      safetyNotes: "Notas importantes de seguridad",
      type: "Tipo",
      useMaintenance: "Uso + mantenimiento"
    }
  },
  ru: {
    localeName: "Русский",
    nav: {
      home: "Главная",
      products: "Продукты",
      capabilities: "Возможности",
      resources: "Ресурсы",
      inquiry: "Запрос",
      requestQuote: "Запросить цену"
    },
    footer: {
      source: "Исходный профиль продукта",
      contact: "Связаться с отделом закупок"
    },
    productFields: {
      category: "Категория",
      agent: "Состав",
      format: "Формат",
      models: "Модели",
      standards: "Стандарты",
      temperature: "Температура",
      pressure: "Давление",
      charge: "Заряд",
      rating: "Рейтинг",
      details: "Подробнее",
      quote: "Запрос",
      source: "Исходные данные",
      requestQuote: "Запросить цену",
      viewProduct: "Смотреть продукт",
      allProducts: "Все продукты"
    },
    home: {
      eyebrow: "Промышленная пожарная безопасность",
      title: "Производство огнетушителей для глобальных B2B-закупок",
      intro:
        "Hebei Tezhi Fire Fighting Equipment Co., Ltd. поставляет порошковые, CO2, водные и передвижные огнетушители для дистрибьюторов, промышленных проектов и программ безопасности.",
      explore: "Открыть каталог",
      source: "Смотреть исходный профиль",
      verified: "Проверенные данные продукта",
      metrics: ["Семейств продуктов", "Стандарты", "Готово для дистрибьюторов", "Процесс запроса"],
      catalogLabel: "Технический каталог",
      catalogTitle: "Семейства огнетушителей",
      catalogText:
        "Категории и изображения структурированы для экспортных покупателей на основе предоставленного профиля Tezhi.",
      filtersTitle: "Фильтры закупки",
      suppressionAgent: "Огнетушащий состав",
      format: "Формат",
      sendRequirement: "Отправить потребность",
      certified: "Сертифицированная категория",
      models: "Модели",
      standard: "Стандарт",
      charge: "Заряд",
      quoteSeries: "Запросить серию",
      viewDetails: "Подробнее",
      capabilityLabel: "Возможности предприятия",
      capabilityTitle: "Для технических покупателей, а не потребительского просмотра",
      capabilityText:
        "Сайт сохраняет промышленный стиль: четкие технические данные, контрастные блоки и быстрый путь от каталога к запросу.",
      capabilityItems: [
        ["Интегрированное производство", "НИОКР, производство, продажи и технический сервис для поставок пожарного оборудования."],
        ["Качество через инспекцию", "Продукты организованы вокруг национальной проверки, инспекций и контроля качества."],
        ["Поддержка экспортных закупок", "Структурированный каталог, спецификации и маршрут запроса для международных покупателей."]
      ],
      qualityLabel: "Контроль качества",
      qualityTitle: "Документы качества и матрица спецификаций",
      qualityText:
        "Закупочный обзор стандартов продукта и ожидаемых документов: сертификаты, отчеты и инструкции.",
      resourceTitle: "Центр ресурсов покупателя",
      inquiryLabel: "Портал запроса",
      inquiryTitle: "Отправить технический запрос на закупку",
      directContact: "Прямой контакт",
      manufacturer: "Производитель",
      b2bSupply: "B2B-поставка",
      reports: "Отчеты",
      manuals: "Инструкции"
    },
    forms: {
      fullName: "Полное имя",
      fullNamePlaceholder: "Менеджер по закупкам",
      company: "Компания",
      companyPlaceholder: "Название организации",
      email: "Эл. почта",
      country: "Страна / регион",
      countryPlaceholder: "Рынок назначения",
      productInterest: "Интересующий продукт",
      selectProduct: "Выберите семейство продуктов",
      quantity: "Ориентировочное количество",
      quantityPlaceholder: "Единицы / контейнеры",
      requirement: "Технические требования",
      requirementPlaceholder: "Модели, сертификаты, упаковка, бренд, порт назначения...",
      submit: "Отправить запрос",
      interestedProduct: "Интересующий продукт"
    },
    inquiry: {
      eyebrow: "RFQ / Технический",
      title: "Запрос на пожарное оборудование",
      description:
        "Укажите модели, количество, упаковку, рынок назначения и требования к сертификации для структурированного B2B-предложения.",
      requestLabel: "Форма запроса",
      procurementTitle: "Данные закупки",
      contactLabel: "Канал связи",
      directTitle: "Прямой контакт с заводом"
    },
    productsPage: {
      title: "Промышленный каталог огнетушителей",
      description:
        "Просмотрите семейства Tezhi с диапазонами моделей, стандартами, объемами заряда и исходными ссылками.",
      eyebrow: "Каталог / Экспорт"
    },
    productDetail: {
      specRecord: "Запись спецификации",
      technicalData: "Технические данные",
      recommendedLabel: "Рекомендуемые продукты",
      recommendedTitle: "Связанные огнетушители",
      recommendedText:
        "Связанные семейства для сравнения состава, формата емкости и закупочного покрытия."
    },
    about: {
      title: "Hebei Tezhi Fire Fighting Equipment Co., Ltd.",
      description:
        "Технологически ориентированный производитель, объединяющий разработку, производство, продажи и технический сервис.",
      eyebrow: "Завод / Качество",
      profileLabel: "Профиль компании",
      profileTitle: "Производственная база",
      profileText:
        "Компания находится в экономической зоне развития Хэцзянь, Хэбэй, и специализируется на продуктах пожаротушения и материалах противопожарной защиты для коммерческих и промышленных покупателей.",
      bullets: [
        "Интеграция НИОКР, производства, продаж и сервиса",
        "Качество с национальной проверкой и инспекцией",
        "Каталог подготовлен для международных закупок"
      ],
      certifications: [
        "Квалификационные сертификаты",
        "Отчеты инспекции",
        "Инструкции по эксплуатации и обслуживанию",
        "Проверка пожарной продукции органами управления ЧС",
        "Инспекция контроля качества"
      ],
      imageLabel: "Исходное изображение",
      imageTitle: "Сигнал завода",
      certLabel: "Поддержка сертификатов",
      certTitle: "Документы, которые запрашивают покупатели",
      resourcesLabel: "Ресурсы соответствия",
      resourcesTitle: "Структура центра документов",
      resourcesText:
        "Центр разделяет сертификаты, отчеты по моделям и инструкции, чтобы проверять доказательства по этапам закупки.",
      openResources: "Открыть ресурсы"
    },
    resources: {
      title: "Центр технических ресурсов",
      description:
        "Сертификаты, отчеты инспекций и инструкции по эксплуатации/обслуживанию для закупок и соответствия.",
      eyebrow: "Документы / Соответствие",
      architecture: "Архитектура документов",
      verification: "Трехуровневая проверка покупателя",
      verificationText:
        "Покупатели проверяют сертификаты, сопоставляют отчеты с моделями и открывают инструкции для послепродажной поддержки.",
      stats: ["Изображения сертификатов", "Индексы отчетов", "Категории инструкций"],
      certificates: "Квалификационные сертификаты",
      certificatesTitle: "Галерея сертификатов",
      certificatesText:
        "Визуальная доска сертификатов для быстрой проверки доверия покупателя.",
      viewLocalCertificates: "Смотреть локальные сертификаты",
      reports: "Отчеты инспекции",
      reportsTitle: "Матрица отчетов по моделям",
      reportsText:
        "Структура по моделям помогает быстро сопоставлять документы и SKU.",
      openReports: "Открыть исходные отчеты",
      manuals: "Эксплуатация и обслуживание",
      manualsTitle: "Библиотека эксплуатации и обслуживания",
      manualsText:
        "Инструкции отображаются прямо на сайте для программ послепродажной поддержки.",
      viewManuals: "Смотреть инструкции",
      manualContents: "Содержание инструкции",
      typicalSections: "Типовые разделы",
      viewSection: "Смотреть раздел",
      source: "Источник",
      localManual: "Локальная инструкция",
      openCertificate: "Открыть",
      closePreview: "Закрыть просмотр сертификата",
      previous: "Назад",
      next: "Далее"
    },
    resourceCards: [
      ["Квалификационные сертификаты", "Документы компании и изображения 3C-сертификатов продукта."],
      ["Отчеты инспекции", "Библиотека по моделям для основных серий."],
      ["Инструкции по эксплуатации и обслуживанию", "Инструкции, сгруппированные по семействам огнетушителей."]
    ],
    manualHighlights: [
      "Обзор продукта и сценарии применения",
      "Основная структура и принцип работы",
      "Технические показатели и параметры моделей",
      "Метод работы и дистанция тушения",
      "Хранение, проверка, обслуживание и вывод из эксплуатации"
    ],
    manual: {
      englishManual: "Техническая инструкция",
      back: "Назад к инструкциям",
      manualFile: "Файл инструкции",
      referencedStandards: "Ссылочные стандарты",
      operation: "Эксплуатация",
      operatingMethod: "Метод работы",
      instruction: "Инструкция",
      maintenance: "Обслуживание",
      checks: "Проверки сервиса и обслуживания",
      safety: "Безопасность",
      safetyNotes: "Важные замечания по безопасности",
      type: "Тип",
      useMaintenance: "Эксплуатация + обслуживание"
    }
  }
} as const;

export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}

export type LocalizedProduct = Product & ProductTranslation;

export function localizeProduct(product: Product, locale: Locale): LocalizedProduct {
  return {
    ...product,
    ...(productTranslations[locale][product.id] ?? {})
  };
}

export async function getLocalizedProducts(locale: Locale) {
  return (await getPublicContent()).products.map((product) => localizeProduct(product, locale));
}

export async function getLocalizedProduct(id: string, locale: Locale) {
  const product = (await getPublicContent()).products.find((item) => item.id === id);
  return product ? localizeProduct(product, locale) : undefined;
}

export function getLocalizedResourceOverview(locale: Locale) {
  const dictionary = getDictionary(locale);

  return resourceOverview.map((item, index) => ({
    ...item,
    href: localizedPath(locale, item.href),
    title: dictionary.resourceCards[index][0],
    summary: dictionary.resourceCards[index][1],
    label: dictionary.resourceCards[index][0]
  }));
}

export function getLocalizedManualHighlights(locale: Locale) {
  return [...getDictionary(locale).manualHighlights];
}

export async function getLocalizedCertificates(locale: Locale): Promise<CertificateImage[]> {
  const titlePrefix = {
    fr: "Certificat de qualification",
    es: "Certificado de calificación",
    ru: "Квалификационный сертификат"
  }[locale];

  const images = (await getPublicContent()).sectionImages.filter(
    (item) => item.page === "resources" && item.section === "certificates"
  );

  return images.map((item, index) => ({
    image: item.image,
    sourceUrl: item.image,
    title: `${titlePrefix} ${String(index + 1).padStart(2, "0")}`
  }));
}

const reportTypeTranslations = {
  fr: {
    "Water-based": "Agent aqueux",
    "Wheeled water-based": "Agent aqueux sur roues",
    CO2: "CO2",
    "Wheeled CO2": "CO2 sur roues",
    "Dry powder": "Poudre",
    "Wheeled dry powder": "Poudre sur roues",
    "Suspended dry powder": "Poudre suspendue"
  },
  es: {
    "Water-based": "Agente acuoso",
    "Wheeled water-based": "Agente acuoso sobre ruedas",
    CO2: "CO2",
    "Wheeled CO2": "CO2 sobre ruedas",
    "Dry powder": "Polvo",
    "Wheeled dry powder": "Polvo sobre ruedas",
    "Suspended dry powder": "Polvo suspendido"
  },
  ru: {
    "Water-based": "Водный состав",
    "Wheeled water-based": "Водный передвижной",
    CO2: "CO2",
    "Wheeled CO2": "Передвижной CO2",
    "Dry powder": "Порошок",
    "Wheeled dry powder": "Передвижной порошок",
    "Suspended dry powder": "Подвесной порошок"
  }
} as const;

const groupTranslations = {
  fr: {
    "Dry powder": "Poudre",
    "Water-based": "Agent aqueux",
    Suspended: "Suspendu",
    General: "Général"
  },
  es: {
    "Dry powder": "Polvo",
    "Water-based": "Agente acuoso",
    Suspended: "Suspendido",
    General: "General"
  },
  ru: {
    "Dry powder": "Порошок",
    "Water-based": "Водный состав",
    Suspended: "Подвесные",
    General: "Общие"
  }
} as const;

const manualFormatTranslations = {
  fr: {
    Portable: "Portable",
    Wheeled: "Sur roues",
    Suspended: "Suspendu"
  },
  es: {
    Portable: "Portátil",
    Wheeled: "Sobre ruedas",
    Suspended: "Suspendido"
  },
  ru: {
    Portable: "Переносной",
    Wheeled: "Передвижной",
    Suspended: "Подвесной"
  }
} as const;

const manualAgentTranslations = {
  fr: {
    "ABC dry powder": "Poudre ABC",
    CO2: "CO2",
    "Water-based": "Agent aqueux"
  },
  es: {
    "ABC dry powder": "Polvo ABC",
    CO2: "CO2",
    "Water-based": "Agente acuoso"
  },
  ru: {
    "ABC dry powder": "Порошок ABC",
    CO2: "CO2",
    "Water-based": "Водный состав"
  }
} as const;

function translatedValue(locale: Locale, value: string | undefined, maps: Record<Locale, Record<string, string>>) {
  if (!value) {
    return value;
  }

  return maps[locale][value] ?? value;
}

export function getLocalizedInspectionReports(locale: Locale): ResourceLink[] {
  const typeMap = reportTypeTranslations[locale] as Record<string, string>;
  return inspectionReports.map((item) => ({
    ...item,
    group: translatedValue(locale, item.group, groupTranslations),
    type: typeMap[item.type] ?? item.type
  }));
}

type LocalizedManualContent = {
  title: string;
  productFamily: string;
  type: string;
  summary: string;
  operatingSteps: string[];
  sections: MaintenanceManual["sections"];
  maintenanceChecks: string[];
  safetyNotes: string[];
};

async function manualFamilyName(manual: MaintenanceManual, locale: Locale) {
  const productsById = Object.fromEntries(
    (await getLocalizedProducts(locale)).map((product) => [product.id, product])
  );
  if (manual.slug === "wheeled-dry-powder-20-35") {
    return {
      fr: "Extincteur sur roues à poudre ABC 20/35 kg",
      es: "Extintor de polvo ABC sobre ruedas 20/35 kg",
      ru: "Передвижной порошковый огнетушитель ABC 20/35 кг"
    }[locale];
  }
  if (manual.slug === "wheeled-dry-powder-50") {
    return {
      fr: "Extincteur sur roues à poudre ABC 50 kg",
      es: "Extintor de polvo ABC sobre ruedas 50 kg",
      ru: "Передвижной порошковый огнетушитель ABC 50 кг"
    }[locale];
  }
  return productsById[manual.slug]?.name ?? manual.productFamily;
}

export async function getLocalizedManualContent(
  manual: MaintenanceManual,
  locale: Locale
): Promise<LocalizedManualContent> {
  const dictionary = getDictionary(locale);
  const family = await manualFamilyName(manual, locale);
  const templates = {
    fr: {
      title: `${family} - manuel d'utilisation et maintenance`,
      summary: `Instructions localisées pour l'utilisation, le stockage, l'inspection et la maintenance de ${family}.`,
      steps: [
        "Amener l'extincteur à une position sûre, de préférence au vent.",
        "Retirer la goupille de sécurité et maintenir l'appareil stable.",
        "Diriger la buse ou le pistolet vers la base des flammes.",
        "Actionner la poignée ou la vanne selon l'étiquette produit.",
        "Balayer la base du feu jusqu'à extinction et surveiller toute reprise."
      ],
      sections: [
        [
          "Présentation et application",
          `${family} est destiné à la première intervention sur les départs de feu dans des environnements commerciaux et industriels.`,
          [
            "Utiliser uniquement lorsque le feu reste initial et accessible.",
            "Former l'opérateur au type d'agent et au format de l'appareil.",
            "Suivre l'étiquette produit et les procédures du site."
          ]
        ],
        [
          "Structure et principe",
          "L'appareil comprend un cylindre, une tête de vanne, un indicateur ou dispositif de pression, un ensemble de projection et l'agent extincteur.",
          [
            "Vérifier l'intégrité du cylindre, de la vanne et du flexible.",
            "Ne pas modifier les composants sous pression.",
            "Maintenir les buses et pistolets propres et dégagés."
          ]
        ],
        [
          "Stockage et inspection",
          "Stocker dans un emplacement visible, sec, accessible et protégé des chocs, de la chaleur excessive et de la corrosion.",
          [
            "Contrôler régulièrement la pression, les scellés et l'état extérieur.",
            "Retirer du service tout appareil endommagé, corrodé ou déchargé.",
            "Conserver les enregistrements de maintenance avec l'appareil."
          ]
        ]
      ],
      checks: [
        "Confier la réparation et la recharge à une organisation autorisée.",
        "Confirmer l'absence de pression interne avant tout démontage.",
        "Inspecter cylindre, vanne, flexible, buse, roues et indicateurs selon le format.",
        "Effectuer les essais hydrostatiques lorsque les normes ou la plaque signalétique l'exigent.",
        "Remplacer joints, pièces usées et agent extincteur conformément aux règles de maintenance."
      ],
      safety: [
        "Ne pas utiliser un extincteur endommagé ou hors pression.",
        "Garder une distance sûre et viser la base des flammes.",
        "Pour les feux électriques, couper l'alimentation dès que cela est sûr.",
        "Ne pas recharger avec un agent non approuvé."
      ]
    },
    es: {
      title: `${family} - manual de uso y mantenimiento`,
      summary: `Instrucciones localizadas para operación, almacenamiento, inspección y mantenimiento de ${family}.`,
      steps: [
        "Lleve el extintor a una posición segura, preferiblemente a favor del viento.",
        "Retire el pasador de seguridad y mantenga el equipo estable.",
        "Apunte la boquilla o pistola a la base de la llama.",
        "Accione la manija o válvula según la etiqueta del producto.",
        "Barra la base del fuego hasta extinguirlo y vigile posibles reigniciones."
      ],
      sections: [
        [
          "Descripción y aplicación",
          `${family} está diseñado para primera respuesta ante incendios iniciales en entornos comerciales e industriales.`,
          [
            "Úselo solo cuando el incendio sea inicial y accesible.",
            "Capacite al operador en el agente y formato del equipo.",
            "Siga la etiqueta del producto y los procedimientos del sitio."
          ]
        ],
        [
          "Estructura y principio",
          "El equipo incluye cilindro, cabeza de válvula, indicador o dispositivo de presión, conjunto de descarga y agente extintor.",
          [
            "Compruebe cilindro, válvula y manguera antes de usar.",
            "No modifique componentes presurizados.",
            "Mantenga boquillas y pistolas limpias y sin obstrucciones."
          ]
        ],
        [
          "Almacenamiento e inspección",
          "Guarde el extintor en un lugar visible, seco, accesible y protegido de impactos, calor excesivo y corrosión.",
          [
            "Revise presión, sellos y condición externa periódicamente.",
            "Retire de servicio unidades dañadas, corroídas o descargadas.",
            "Conserve registros de mantenimiento junto al equipo."
          ]
        ]
      ],
      checks: [
        "Encargue reparación y recarga a una organización autorizada.",
        "Confirme que no exista presión interna antes de desmontar.",
        "Inspeccione cilindro, válvula, manguera, boquilla, ruedas e indicadores según el formato.",
        "Realice pruebas hidrostáticas cuando lo exijan normas o placa.",
        "Sustituya sellos, piezas gastadas y agente extintor según reglas de mantenimiento."
      ],
      safety: [
        "No use un extintor dañado o sin presión.",
        "Mantenga distancia segura y apunte a la base de las llamas.",
        "En incendios eléctricos, desconecte la energía cuando sea seguro.",
        "No recargue con un agente no aprobado."
      ]
    },
    ru: {
      title: `${family} - инструкция по эксплуатации и обслуживанию`,
      summary: `Локализованные указания по эксплуатации, хранению, проверке и обслуживанию ${family}.`,
      steps: [
        "Переместите огнетушитель в безопасную позицию, желательно с наветренной стороны.",
        "Извлеките предохранительную чеку и удерживайте устройство устойчиво.",
        "Направьте насадку или пистолет к основанию пламени.",
        "Нажмите рукоятку или откройте клапан согласно этикетке продукта.",
        "Ведите струю по основанию огня до тушения и контролируйте повторное возгорание."
      ],
      sections: [
        [
          "Обзор и применение",
          `${family} предназначен для первичного реагирования на начальные пожары в коммерческих и промышленных условиях.`,
          [
            "Используйте только если пожар начальный и доступный.",
            "Оператор должен знать тип состава и формат устройства.",
            "Следуйте этикетке продукта и процедурам объекта."
          ]
        ],
        [
          "Структура и принцип работы",
          "Устройство включает цилиндр, клапанную головку, индикатор или устройство давления, узел подачи и огнетушащий состав.",
          [
            "Проверяйте цилиндр, клапан и рукав перед использованием.",
            "Не изменяйте компоненты под давлением.",
            "Держите насадки и пистолеты чистыми и свободными."
          ]
        ],
        [
          "Хранение и проверка",
          "Храните устройство в заметном, сухом и доступном месте, защищенном от ударов, перегрева и коррозии.",
          [
            "Регулярно проверяйте давление, пломбы и внешний вид.",
            "Выводите из эксплуатации поврежденные, корродированные или разряженные устройства.",
            "Храните записи обслуживания вместе с оборудованием."
          ]
        ]
      ],
      checks: [
        "Ремонт и перезарядку должна выполнять авторизованная организация.",
        "Перед разборкой убедитесь в отсутствии внутреннего давления.",
        "Проверяйте цилиндр, клапан, рукав, насадку, колеса и индикаторы с учетом формата.",
        "Проводите гидравлические испытания, когда это требуется стандартами или шильдиком.",
        "Заменяйте уплотнения, изношенные детали и состав согласно правилам обслуживания."
      ],
      safety: [
        "Не используйте поврежденный или разряженный огнетушитель.",
        "Соблюдайте безопасную дистанцию и направляйте струю к основанию пламени.",
        "При пожарах электрооборудования отключайте питание, когда это безопасно.",
        "Не перезаряжайте неутвержденным составом."
      ]
    }
  }[locale];

  return {
    title: templates.title,
    productFamily: family,
    type: dictionary.manual.useMaintenance,
    summary: templates.summary,
    operatingSteps: templates.steps,
    sections: (templates.sections as Array<[string, string, string[]]>).map(([title, body, bullets]) => ({
      title,
      body,
      bullets
    })),
    maintenanceChecks: templates.checks,
    safetyNotes: templates.safety
  };
}

export async function getLocalizedManuals(locale: Locale) {
  return Promise.all(maintenanceManuals.map(async (manual) => {
    const content = await getLocalizedManualContent(manual, locale);
    return {
      ...manual,
      agent: translatedValue(locale, manual.agent, manualAgentTranslations) ?? manual.agent,
      format: translatedValue(locale, manual.format, manualFormatTranslations) ?? manual.format,
      group: translatedValue(locale, manual.group, groupTranslations),
      href: localizedPath(locale, manual.href),
      title: content.title,
      productFamily: content.productFamily,
      type: content.type,
      summary: content.summary
    };
  }));
}

export async function getLocalizedManual(slug: string, locale: Locale) {
  const manual = maintenanceManuals.find((item) => item.slug === slug);
  if (!manual) {
    return undefined;
  }

  return {
    ...manual,
    ...(await getLocalizedManualContent(manual, locale)),
    agent: translatedValue(locale, manual.agent, manualAgentTranslations) ?? manual.agent,
    format: translatedValue(locale, manual.format, manualFormatTranslations) ?? manual.format,
    group: translatedValue(locale, manual.group, groupTranslations),
    href: localizedPath(locale, manual.href)
  };
}
