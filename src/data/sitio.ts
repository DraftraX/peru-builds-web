// Canales de contacto. Al completarlos, los botones de envío aparecen solos.
export const contacto = {
  whatsapp: '51940771896', // solo dígitos con código de país, ej. 51XXXXXXXXX
  correo: 'contacto@archity.pe',
};

export const secciones = [
  { id: 'nosotros', nombre: 'Nosotros' },
  { id: 'proyecto', nombre: 'Proyecto' },
  { id: 'servicios', nombre: 'Servicios' },
  { id: 'aledanos', nombre: 'Aledaños' },
  { id: 'simulador', nombre: 'Simulador' },
];

// Vistas aéreas en 360° propias. `id` es el nombre del archivo en public/360.
export const lugares = [
  { id: 'castillo-lamas', nombre: 'Castillo de Lamas', ciudad: 'Lamas' },
  { id: 'aeropuerto-tarapoto', nombre: 'Aeropuerto', ciudad: 'Tarapoto' },
  { id: 'plaza-alto-tarapoto', nombre: 'Plaza (vista alta)', ciudad: 'Tarapoto' },
  { id: 'plaza-lamas', nombre: 'Plaza', ciudad: 'Lamas' },
  { id: 'plaza-bajo-tarapoto', nombre: 'Plaza (vista baja)', ciudad: 'Tarapoto' },
  { id: 'plaza-cacatachi', nombre: 'Plaza', ciudad: 'Cacatachi' },
  { id: 'plaza-banda-de-shilcayo', nombre: 'Plaza', ciudad: 'La Banda de Shilcayo' },
  { id: 'plaza-bajo-lamas', nombre: 'Plaza (vista baja)', ciudad: 'Lamas' },
  { id: 'plaza-lateral-derecho-tarapoto', nombre: 'Plaza (lateral derecho)', ciudad: 'Tarapoto' },
  { id: 'plaza-lateral-izquierdo-tarapoto', nombre: 'Plaza (lateral izquierdo)', ciudad: 'Tarapoto' },
  { id: 'precio-uno-tarapoto', nombre: 'Precio Uno', ciudad: 'Tarapoto' },
  { id: 'ucv', nombre: 'UCV', ciudad: 'Universidades' },
  { id: 'upeu-y-colegio-militar-santa-lucia', nombre: 'UPeU y Colegio Militar Santa Lucía', ciudad: 'Universidades' },
];

export const datos = [
  ['Sede central', 'Trujillo'], ['En expansión', 'Tarapoto'], ['Servicio', 'Compra'], ['Servicio', 'Venta'],
  ['Servicio', 'Alquiler'], ['Asesoría', 'Personalizada'],
];

export const servicios = [
  { nombre: 'Compra', simbolo: 'techo', interes: 'comprar' },
  { nombre: 'Venta', simbolo: 'chakana', interes: 'vender' },
  { nombre: 'Alquiler', simbolo: 'sol', interes: 'alquilar' },
  { nombre: 'Inversión', simbolo: 'andenes', interes: 'invertir' },
  { nombre: 'Asesoría', simbolo: 'rio', interes: 'comprar' },
];

export const enfoque = [
  { titulo: 'Departamentos', simbolo: 'andenes', foto: 'plaza-alto-tarapoto', tipo: 'departamento', interes: 'comprar',
    texto: 'Departamentos pensados para vivir o invertir, con distribuciones funcionales y buena ubicación. Te ayudamos a comparar opciones y a elegir con información clara.' },
  { titulo: 'Casas', simbolo: 'techo', foto: 'plaza-lamas', tipo: 'casa', interes: 'comprar',
    texto: 'Casas para familias que buscan más espacio y tranquilidad. Te asesoramos en la búsqueda, la evaluación y todo el proceso de compra, venta o alquiler.' },
  { titulo: 'Edificios residenciales', simbolo: 'chakana', foto: 'plaza-bajo-tarapoto', tipo: 'edificio', interes: 'comprar',
    texto: 'Edificios residenciales con unidades para distintas etapas de la vida. Te orientamos sobre ubicación, características y condiciones de cada propiedad.' },
  { titulo: 'Oportunidades de inversión', simbolo: 'rio', foto: 'aeropuerto-tarapoto', tipo: 'terreno', interes: 'invertir',
    texto: 'Terrenos, casas y departamentos como alternativa para hacer crecer tu patrimonio. Analizamos contigo cada oportunidad antes de que tomes una decisión.' },
  { titulo: 'Alquiler', simbolo: 'sol', foto: 'castillo-lamas', tipo: 'departamento', interes: 'alquilar',
    texto: 'Si buscas alquilar o poner en alquiler tu propiedad, te acompañamos para encontrar la opción adecuada con un proceso claro y seguro.' },
];

// Símbolos propios, dibujados en una rejilla de 100 × 100.
export const simbolos: Record<string, string> = {
  techo: 'M50 14L96 52V74L50 36L4 74V52zM50 46L82 73V92H18V73z',
  chakana: 'M36 6H64V22H78V36H94V64H78V78H64V94H36V78H22V64H6V36H22V22H36zM50 38a12 12 0 1 0 0 24a12 12 0 1 0 0-24z',
  sol: 'M50 5a45 45 0 1 0 0 90a45 45 0 1 0 0-90zM50 20a30 30 0 1 1 0 60a30 30 0 1 1 0-60z',
  andenes: 'M38 10H62V30H78V50H92V70H8V50H22V30H38zM8 78H92V92H8z',
  rio: 'M2 34C18 14 34 14 50 34S82 54 98 34V52C82 72 66 72 50 52S18 32 2 52zM2 66C18 46 34 46 50 66S82 86 98 66V84C82 104 66 104 50 84S18 64 2 84z',
};
