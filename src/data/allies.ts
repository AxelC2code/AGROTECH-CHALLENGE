export interface Ally {
  id: string;
  name: string;
  logo: string;
  url?: string;
  category?: string;
}

export const alliados: Ally[] = [
  {
    id: 'peru-tech-week',
    name: 'PERU TECH WEEK',
    logo: '/PERU-TECH-WEEK.png',
    url: 'https://techweek.pe/',
    category: 'Iniciativa Oficial'
  },
  {
    id: 'lead-upn-trujillo',
    name: 'LEAD UPN TRUJILLO',
    logo: '/LEAD%20UPN%20TRUJILLO.png',
    url: 'https://www.instagram.com/leadupn_trujillo/',
    category: 'Comunidad Líder'
  },
  {
    id: 'aneic',
    name: 'ANEIC',
    logo: '/ANEIC.png',
    url: 'https://www.instagram.com/aneicupntrujillo/',
    category: 'Asociación Estudiantil'
  },
  {
    id: 'upn-eureka',
    name: 'UPN EUREKA',
    logo: '/UPN%20EUREKA.png',
    url: 'https://www.upn.edu.pe/sostenibilidad/eureka-upn',
    category: 'Sostenibilidad & Ciencia'
  },
  {
    id: 'figma-trujillo',
    name: 'FIGMA TRUJILLO',
    logo: '/FIGMA.PNG',
    url: 'https://www.instagram.com/fof_trujillo/',
    category: 'Diseño & Producto'
  },
  {
    id: 'itnova',
    name: 'ITNOVA+',
    logo: '/ITNOVA+.png',
    url: 'https://itnovaplus.com/',
    category: 'Tecnología & Consultoría'
  },
  {
    id: 'ing-empresarial',
    name: 'ING EMPRESARIAL',
    logo: '/ING%20EMPRESARIAL.png',
    url: 'https://www.instagram.com/iemp_oficiall/',
    category: 'Ingeniería Empresarial'
  },
  {
    id: 'dijkstraidos',
    name: 'DIJKSTRAIDOS',
    logo: '/DIJKSTRAIDOS.png',
    url: 'https://instagram.com/dijkstraidos?srtk=NGVtN2RodDR5Znlh',
    category: 'Comunidad Dev'
  },
  {
    id: 'prodaseii',
    name: 'PRODASEII',
    logo: '/Prodaseii.jpg',
    url: 'https://www.instagram.com/prodaseii/',
    category: 'Agroindustria & Alianzas'
  },
];
