import type { Producto } from "./tipos";

// Datos del local. Cámbialos aquí y se actualiza toda la landing.
export const CAFETERIA = {
  nombre: "Café Candela",
  eslogan: "El café de siempre, en tu calle de siempre.",
  direccion: "Calle del Olivo 12, 28012 Madrid",
  mapa: "https://www.google.com/maps/search/?api=1&query=Calle+del+Olivo+12+Madrid",
  telefono: "+34 910 123 456",
  email: "hola@cafecandela.es",
  horario: [
    { dias: "Lunes a viernes", horas: "7:30 – 20:00" },
    { dias: "Sábados", horas: "8:30 – 20:00" },
    { dias: "Domingos y festivos", horas: "9:00 – 14:00" },
  ],
  redes: [
    { nombre: "Instagram", url: "https://instagram.com/" },
    { nombre: "Facebook", url: "https://facebook.com/" },
    { nombre: "TikTok", url: "https://tiktok.com/" },
  ],
} as const;

export const CATEGORIAS = ["Cafés", "Infusiones", "Repostería"] as const;

// Carta de respaldo: se muestra si Supabase no está configurado o no responde.
// Es la misma que se cargó en la tabla `productos`.
export const CARTA_LOCAL: Producto[] = [
  { id: 1, categoria: "Cafés", nombre: "Café solo", descripcion: "Espresso corto e intenso, de tueste natural.", precio: 1.3 },
  { id: 2, categoria: "Cafés", nombre: "Café con leche", descripcion: "Nuestro espresso con leche cremosa bien caliente.", precio: 1.6 },
  { id: 3, categoria: "Cafés", nombre: "Cappuccino", descripcion: "Espresso, leche vaporizada y espuma con cacao.", precio: 2.2 },
  { id: 4, categoria: "Infusiones", nombre: "Té verde", descripcion: "Sencha suave y aromático, servido en tetera.", precio: 1.8 },
  { id: 5, categoria: "Repostería", nombre: "Croissant", descripcion: "De mantequilla, horneado cada mañana.", precio: 1.5 },
  { id: 6, categoria: "Repostería", nombre: "Tarta de zanahoria", descripcion: "Casera, con nueces y crema de queso.", precio: 3.2 },
];

const formatoEuro = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" });
export const euros = (n: number) => formatoEuro.format(n);
