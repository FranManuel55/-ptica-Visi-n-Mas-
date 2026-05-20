export const siteConfig = {
  name: 'Optica Vision Mas',
  description: 'Tu óptica de confianza en Mendoza. Amplia gama de anteojos, lentes de contacto y accesorios con la mejor atención personalizada.',
  url: 'https://opticavisionmas.com',
  whatsapp: '5492610000000',
  email: 'info@opticavisionmas.com',
  phone: '+54 9261 000 000',
  address: {
    street: 'Buenos Aires 62',
    city: 'Ciudad',
    province: 'Mendoza',
    country: 'Argentina',
    postalCode: 'M5500',
    full: 'Buenos Aires 62, Ciudad, Mendoza, Argentina',
  },
  coordinates: {
    lat: -32.8894,
    lng: -68.8458,
  },
  hours: [
    { day: 'Lunes a Viernes', hours: '9:00 - 13:00, 16:00 - 20:00' },
    { day: 'Sábados', hours: '9:00 - 13:00' },
    { day: 'Domingos', hours: 'Cerrado' },
  ],
  social: {
    instagram: 'https://www.instagram.com/opticavisionmass/',
    facebook: '#',
    tiktok: '#',
  },
  rating: {
    average: 4.8,
    count: 127,
  },
} as const;

export const whatsappMessages = {
  default: 'Hola! Vi su web y me interesa conocer sus servicios.',
  services: 'Hola! Vi su web y me interesa información sobre sus servicios ópticos.',
  products: 'Hola! Vi su web y quiero consultar por productos.',
  appointment: 'Hola! Quiero solicitar un turno para atención personalizada.',
  pricing: 'Hola! Me gustaría conocer los precios y métodos de pago.',
} as const;

export function getWhatsAppLink(message: keyof typeof whatsappMessages = 'default'): string {
  const phone = siteConfig.whatsapp.replace(/\D/g, '');
  const text = encodeURIComponent(whatsappMessages[message]);
  return `https://wa.me/${phone}?text=${text}`;
}