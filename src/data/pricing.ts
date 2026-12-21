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
    name: "Gratuito",
    annualPrice: 0,
    monthlyPrice: 0,
    color: "#18afe2",

    features: [
      "Todas las aplicaciones",
      "Acceso solo por 10 días",
    ],

    buttonText: "Comienza ahora",
    buttonHref: "/demo",
    freeTrial: false,
  },
  {
    id: "standard",
    name: "Esencial",
    annualPrice: 130.00,
    monthlyPrice: 150.00,
    color: "#fa777e",

    features: [
      "Aplicaciones",
      "Ventas, Facturación, POS",
    ],

    buttonText: "Compra ahora",
    buttonHref: "/contacto?plan=standard",
    freeTrial: true,
  },
  {
    id: "custom",
    name: "Total",
    annualPrice: 180.00,
    monthlyPrice: 200.00,
    color: "#00bfa9",

    features: [
      "Todas las aplicaciones",
      "Inventario, Ventas, Facturación, POS",
      "Multiempresa",
    ],

    buttonText: "Compra ahora",
    buttonHref: "/contacto?plan=custom",
    freeTrial: true,
  },
];
