import { Product, ProductCategory } from './types';

// Una base de datos simulada de productos de alta calidad
export const PRODUCTS: Product[] = [
  {
    id: 't-001',
    name: 'Terno Ejecutivo Italiano Slim Fit',
    category: ProductCategory.SUIT,
    price: 850.00,
    description: 'Terno de corte italiano en lana virgen azul marino. Ideal para oficina y reuniones de negocios.',
    image: 'https://i.pinimg.com/originals/3d/08/a1/3d08a1be7ee1b534e6a3627d11925447.jpg', 
    tags: ['oficina', 'negocios', 'formal', 'azul', 'invierno']
  },
  {
    id: 't-002',
    name: 'Esmoquin Black Tie Premium',
    category: ProductCategory.SUIT,
    price: 1200.00,
    description: 'El clásico esmoquin negro con solapa de satén. La elección perfecta para galas y bodas de noche.',
    image: 'https://images-na.ssl-images-amazon.com/images/I/51WP07HPGZL._AC_UL600_SR600,600_.jpg',
    tags: ['gala', 'boda', 'noche', 'negro', 'elegante']
  },
  {
    id: 't-003',
    name: 'Terno Gris Oxford Moderno',
    category: ProductCategory.SUIT,
    price: 790.00,
    description: 'Un estilo versátil en gris medio, perfecto para graduaciones o eventos de día.',
    image: 'https://rtmmoda.com/wp-content/uploads/2020/12/Traje_Gris_Textura.png',
    tags: ['graduación', 'día', 'versátil', 'gris']
  },
  {
    id: 't-004',
    name: 'Terno Beige Lino Verano',
    category: ProductCategory.SUIT,
    price: 920.00,
    description: 'Confeccionado en lino de alta calidad, ideal para bodas en la playa o eventos al aire libre.',
    image: 'https://images-na.ssl-images-amazon.com/images/I/61pk2oTsHgL._SLDPMOBCAROUSELAUTOCROP288221_MCnd_AC_SR462,693_.jpg',
    tags: ['playa', 'verano', 'boda', 'beige', 'aire libre']
  },
  {
    id: 'v-001',
    name: 'Vestido de Gala Rojo Carmesí',
    category: ProductCategory.DRESS,
    price: 650.00,
    description: 'Impactante vestido largo con escote en V y apertura lateral. Tela satinada de alta caída.',
    image: 'https://viniodresses.com/cdn/shop/files/crimson-red-chiffon-pageant-gown-cape-sleeve-prom-dresses-fd2750-prom-dresses-2025-viniodress-red-custom-size.jpg?v=1749682310',
    tags: ['gala', 'noche', 'rojo', 'sensual', 'promocion']
  },
  {
    id: 'v-002',
    name: 'Vestido Cóctel Azul Rey',
    category: ProductCategory.DRESS,
    price: 420.00,
    description: 'Elegancia y sencillez. Vestido a la rodilla con detalles de encaje. Perfecto para graduaciones civiles.',
    image: 'https://almudenaboutique.com/wp-content/uploads/2025/01/VESTIDO-LARGO-FIESTA-AZUL-REY-SIRENA-CORSET-7.jpg',
    tags: ['cóctel', 'graduación', 'azul', 'día', 'noche']
  },
  {
    id: 'v-003',
    name: 'Vestido Maxi Floral Primavera',
    category: ProductCategory.DRESS,
    price: 550.00,
    description: 'Estampado floral delicado sobre fondo pastel. Ideal para bodas de día en jardín.',
    image: 'https://img4.dhresource.com/webp/m/f3/albu/jc/n/07/92d71ddc-c17c-47bd-ae2d-ce72a61a616c.jpg',
    tags: ['jardín', 'boda', 'día', 'primavera', 'estampado']
  },
  {
    id: 'v-004',
    name: 'Vestido Sirena Negro Lentejuelas',
    category: ProductCategory.DRESS,
    price: 980.00,
    description: 'Brilla toda la noche con este diseño corte sirena cubierto de lentejuelas negras discretas.',
    image: 'https://www.kissprom.com/cdn/shop/files/IMG_3678.webp?v=1740903218&width=1000',
    tags: ['noche', 'fiesta', 'negro', 'lujo', 'promocion']
  },
   {
    id: 't-005',
    name: 'Terno Príncipe de Gales',
    category: ProductCategory.SUIT,
    price: 1100.00,
    description: 'Patrón clásico a cuadros sutiles. Para el caballero que busca distinguirse con un toque británico.',
    image: 'https://blogs.gestion.pe/modainc/wp-content/uploads/sites/77/2014/08/caro.jpg',
    tags: ['oficina', 'distinguido', 'cuadros', 'invierno']
  },
  {
    id: 'v-005',
    name: 'Vestido Imperio Rosa Palo',
    category: ProductCategory.DRESS,
    price: 580.00,
    description: 'Corte imperio que favorece la figura, en un tono rosa suave muy romántico. Excelente para damas de honor.',
    image: 'https://m.media-amazon.com/images/I/61sKZ-Ha9fL._AC_UY350_.jpg',
    tags: ['romántico', 'dama de honor', 'rosa', 'boda']
  }
];