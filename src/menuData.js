// Todo el contenido del menú vive aquí: para cambiar un precio o un platillo, edita este archivo.
const base = import.meta.env.BASE_URL

export const assets = {
  mascota: `${base}mascota.png`,
  video: `${base}bienvenida.mp4`,
  poster: `${base}poster.jpg`,
  fotoFachada: `${base}foto-fachada.jpg`,
  fotoIceLatte: `${base}foto-ice-latte.jpg`,
  fotoMaracuya: `${base}foto-maracuya.jpg`,
  fotoFresaCacao: `${base}foto-fresa-cacao.jpg`,
}

export const nav = [
  { id: 'comidas', label: 'Comidas' },
  { id: 'calientes', label: 'Calientes' },
  { id: 'frios', label: 'Fríos' },
  { id: 'frozen', label: 'Frozen' },
  { id: 'otras', label: 'Otras bebidas' },
  { id: 'sucursales', label: 'Sucursales' },
]

export const comidas = [
  { nombre: 'Ciabatta pesto', precio: '$4.50', descripcion: 'Pan ciabatta, pesto, salami, queso mozzarella, queso amarillo, lechuga.' },
  { nombre: 'Sándwich NY', precio: '$4.50', descripcion: 'Pan de granos, jamón, tocino, queso amarillo, queso blanco, tomate, pepinillos, aderezos y vegetales (tomate, cebolla, pepino y lechuga).' },
  { nombre: 'Pizzas personales + 1 Gaseosa', precio: '$5', descripcion: '(Preguntar existencias)' },
  { nombre: 'Torta azteca', precio: '$6', descripcion: 'Torta, pechuga de pollo desmenuzada, queso mozzarella, queso amarillo, quesillo, aguacate, cebolla curtida.' },
  { nombre: 'Sándwich de hamburguesa', precio: '$3', descripcion: 'Pan de hamburguesa, jamón, aderezos, maíz dulce, queso mozzarella y vegetales (tomate, cebolla, lechuga, pepinillo).' },
  { nombre: 'Panini chipotle', precio: '$4.50', descripcion: 'Pan baguette, pollo empanizado, aderezo chipotle, maíz y vegetales (lechuga, pepinillo).' },
  { nombre: 'Wrap César', precio: '$5', descripcion: 'Tortilla de maíz, mix de lechuga, trozos de pollo empanizado, aderezo césar, crutón, cebolla morada, queso parmesano.' },
  { nombre: 'Derretido', precio: '$3', descripcion: 'Pan árabe, queso amarillo y mozzarella.' },
]

// `precios` = lista de [tamaño, precio]. Si solo hay un precio, usa `precio`.
export const calientes = [
  { nombre: 'Espresso', precio: '$1.50' },
  { nombre: 'Americano', precios: [['8 oz', '$1.75'], ['16 oz', '$2.25']] },
  { nombre: 'Latté', precios: [['8 oz', '$2.50'], ['16 oz', '$3.00']] },
  { nombre: 'Capuccino', precios: [['8 oz', '$3.00'], ['16 oz', '$3.50']] },
  { nombre: 'Capuccino saborizado', precios: [['8 oz', '$3.25'], ['16 oz', '$4.00']] },
  { nombre: 'Mocaccino', precios: [['8 oz', '$3.00'], ['16 oz', '$4.00']] },
  { nombre: 'Leche caliente', precios: [['8 oz', '$1.80'], ['16 oz', '$2.50']] },
]

export const frios = [
  { nombre: 'Ice coffee', precios: [['12 oz', '$2.50'], ['16 oz', '$3.00'], ['20 oz', '$3.50']] },
  { nombre: 'Ice latté', precios: [['12 oz', '$3.00'], ['16 oz', '$3.85'], ['20 oz', '$4.80']] },
  { nombre: 'Ice Mocaccino', precios: [['12 oz', '$3.25'], ['16 oz', '$4.00'], ['20 oz', '$5.50']] },
  { nombre: 'Ice caramel macchiato', precios: [['12 oz', '$4.00'], ['16 oz', '$4.80'], ['20 oz', '$5.90']] },
]

export const frozen = [
  { nombre: 'Extasis cítrico', precio: '$3.75', descripcion: 'Un refrescante frozen de maracuyá de textura granizada y tono amarillo suave, preparado con pulpa y semillitas naturales de la fruta que le dan un toque ácido y tropical en cada sorbo.' },
  { nombre: 'Frozen de café', precio: '$3.50', descripcion: 'Preparado con una mezcla fría y cremosa de café y hielo triturado, servido en un vaso veteado con tu elección de chocolate, caramelo o leche condensada para darle ese toque dulce perfecto en cada sorbo.' },
  { nombre: 'Fresa cacao', precio: '$4.00', descripcion: 'Frozen de fresa, leche y hielo triturado hasta lograr una textura cremosa y espesa, coronado y veteado directamente en el vaso con jarabe de chocolate para integrar ambos sabores en cada sorbo.' },
]

export const otras = [
  { nombre: 'Agua', precio: '$1.00' },
  { nombre: 'Agua mineral', precio: '$1.00' },
  { nombre: 'Gaseosas', precio: '$1.00' },
]

export const sucursales = [
  { zona: 'Santa Tecla', detalle: 'sobre 7av norte' },
  { zona: 'Lourdes Colón', detalle: 'Centro, calle Francisco Menéndez' },
  { zona: 'Plaza SOHO', detalle: 'cascadas' },
]

export const contacto = {
  instagram: 'Borsari._pasteleria',
  facebook: 'Borsari',
  instagramUrl: 'https://www.instagram.com/borsari._pasteleria?fqnt=eHZwcmZpNHZ5ZzRz',
  tiktokUrl: 'https://www.tiktok.com/@borsari._elsalvador.sv?_r=1&_t=ZS-9CK5jK0nA96',
  facebookUrl: 'https://www.facebook.com/share/1SJowYSfQv/?mibextid=qi2Omg',
  tiktok: 'Borsari._elsalvador.sv',
  telefono: '7037 5370',
  telefonoLink: '+50370375370',
}
