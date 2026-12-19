export interface Application {
  id: string;
  slug: string;
  name: string;
  icon: string;
  href: string;
  title: string;
  highlight: string;
  description: string;
  seoTitle: string;
  video: string;
  poster: string;
}

export const applications: Application[] = [
  {
    id: "contacts",
    slug: "contactos",
    name: "Contactos",
    icon: "/images/modules/contacts.png",
    href: "/aplicaciones/contactos",

    title: "Gestiona tus contactos",
    highlight: "en S7",

    description:
      "Centraliza la información de tus clientes y proveedores en un solo directorio. Mantén sus datos fiscales y comerciales siempre actualizados.",

    seoTitle: "Contactos en S7 | LinkSoft",

    video: "/videos/contactos.mp4",
    poster: "/images/modules/contacts.png",
  },
  {
    id: "inventory",
    slug: "inventario",
    name: "Inventario",
    icon: "/images/modules/inventory.png",
    href: "/aplicaciones/inventario",

    title: "Controla tu inventario",
    highlight: "en tiempo real",

    description:
      "Gestiona tus productos, almacenes y movimientos de stock desde una plataforma centralizada.",

    seoTitle: "Inventario en S7 | LinkSoft",

    video: "/videos/inventario.mp4",
    poster: "/images/modules/inventory.png",
  },
  {
    id: "sales",
    slug: "ventas",
    name: "Ventas",
    icon: "/images/modules/sales.png",
    href: "/aplicaciones/ventas",

    title: "Gestiona tus ventas",
    highlight: "sin complicaciones",

    description:
      "Administra tus cotizaciones, pedidos y clientes desde una sola plataforma. Simplifica tus procesos comerciales y controla tus ventas en tiempo real.",

    seoTitle: "Ventas en S7 | LinkSoft",

    video: "/videos/ventas.mp4",
    poster: "/images/modules/sales.png",
  },
  {
    id: "pos",
    slug: "pos",
    name: "POS",
    icon: "/images/modules/POS.png",
    href: "/aplicaciones/pos",

    title: "Punto de venta",
    highlight: "ágil en S7",

    description:
      "Vende rápido desde caja con un POS intuitivo, conectado directamente con tu inventario y facturación electrónica.",

    seoTitle: "POS en S7 | LinkSoft",

    video: "/videos/pos.mp4",
    poster: "/images/modules/POS.png",
  },
  {
    id: "invoicing",
    slug: "facturacion",
    name: "Facturación",
    icon: "/images/modules/invoicing.png",
    href: "/aplicaciones/facturacion",

    title: "Facturación electrónica",
    highlight: "en S7",

    description:
      "Emite facturas, boletas y comprobantes electrónicos de forma rápida y segura, cumpliendo con la normativa vigente.",

    seoTitle: "Facturación electrónica en S7 | LinkSoft",

    video: "/videos/facturacion.mp4",
    poster: "/images/modules/invoicing.png",
  },
  {
    id: "accounting",
    slug: "contabilidad",
    name: "Contabilidad",
    icon: "/images/modules/accounting.png",
    href: "/aplicaciones/contabilidad",

    title: "Lleva tu contabilidad",
    highlight: "al día en S7",

    description:
      "Registra tus movimientos contables, cuentas por cobrar y por pagar con reportes claros para una mejor toma de decisiones.",

    seoTitle: "Contabilidad en S7 | LinkSoft",

    video: "/videos/contabilidad.mp4",
    poster: "/images/modules/accounting.png",
  },
  {
    id: "dashboards",
    slug: "tableros",
    name: "Tableros",
    icon: "/images/modules/tableros.png",
    href: "/aplicaciones/tableros",

    title: "Tableros de control",
    highlight: "en tiempo real",

    description:
      "Visualiza los indicadores clave de tu negocio con gráficos claros y métricas actualizadas al instante.",

    seoTitle: "Tableros en S7 | LinkSoft",

    video: "/videos/tableros.mp4",
    poster: "/images/modules/tableros.png",
  },
  {
    id: "settings",
    slug: "ajustes",
    name: "Ajustes",
    icon: "/images/modules/settings.png",
    href: "/aplicaciones/ajustes",

    title: "Configura tu empresa",
    highlight: "a tu medida",

    description:
      "Personaliza usuarios, permisos, sucursales y parámetros generales de S7 según las necesidades de tu negocio.",

    seoTitle: "Ajustes en S7 | LinkSoft",

    video: "/videos/ajustes.mp4",
    poster: "/images/modules/settings.png",
  },
];
