export interface PricingPlan {
  id: string;
  name: string;
  annualPrice: number;
  monthlyPrice: number;
  color: string;
  features: string[];
  buttonText: string;
  buttonHref: string;
  freeTrial: boolean;
}

export const pricingPlans: PricingPlan[] = [
  {
    id: "basic",
    name: "Una aplicación gratis",
    annualPrice: 0,
    monthlyPrice: 0,
    color: "#18afe2",

    features: ["Una aplicación sin límite de usuarios", "Acceso en línea"],

    buttonText: "Comienza ahora",
    buttonHref: "/demo",
    freeTrial: false,
  },
  {
    id: "standard",
    name: "Estándar",
    annualPrice: 7.25,
    monthlyPrice: 8.95,
    color: "#fa777e",

    features: [
      "Todas las aplicaciones",
      "Acceso en línea",
      "Actualizaciones incluidas",
    ],

    buttonText: "Compra ahora",
    buttonHref: "/contacto?plan=standard",
    freeTrial: true,
  },
  {
    id: "custom",
    name: "Personalizado",
    annualPrice: 13.4,
    monthlyPrice: 16.4,
    color: "#00bfa9",

    features: [
      "Todas las aplicaciones",
      "Acceso en línea",
      "Personalización del sistema",
      "Multiempresa",
      "API externa",
    ],

    buttonText: "Compra ahora",
    buttonHref: "/contacto?plan=custom",
    freeTrial: true,
  },
];
