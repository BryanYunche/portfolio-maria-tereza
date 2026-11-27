import type { ImageMetadata } from 'astro';

import inhagapi from '../assets/mapas/inhagapi-uso-cobertura.jpg';
import vilaNazare from '../assets/mapas/vila-nazare-cartografia-participativa.jpg';
import tailandiaUso from '../assets/mapas/tailandia-uso-cobertura-2022.jpg';
import saoJoaoCar from '../assets/mapas/sao-joao-da-ponta-car.jpg';
import monoculturas from '../assets/mapas/tailandia-monoculturas.jpg';
import paracuri from '../assets/mapas/paracuri-ndwi.jpg';
import abrilVermelho from '../assets/mapas/abril-vermelho-localizacao.jpg';
import xingu from '../assets/mapas/xingu-clima.jpg';
import barcarena from '../assets/mapas/barcarena-uso-cobertura.jpg';

export interface Mapa {
  titulo: string;
  curto: string; // nome curto, usado na lista do mapa interativo
  local: string;
  tema: string;
  ano?: string; // ano de elaboração, quando aparece no mapa
  descricao: string;
  fontes: string;
  imagem: ImageMetadata;
  coords: [number, number]; // [longitude, latitude] aproximados, para o mapa interativo
}

// Para adicionar um mapa: coloque a imagem em src/assets/mapas/, importe acima e inclua uma entrada aqui.
export const mapas: Mapa[] = [
  {
    titulo: 'Uso e Cobertura da Terra da Bacia do Rio Inhagapi',
    curto: 'Bacia do Inhagapi',
    local: 'Castanhal, Santa Izabel do Pará e Bujaru — PA',
    tema: 'Uso e cobertura',
    ano: '2024',
    descricao:
      'Classificação do uso da terra em 2022 na bacia: floresta primária e secundária, pastagens, mineração, área urbana e desflorestamento no ano.',
    fontes: 'Ottobacias-ANA (2022), IBGE (2023), TerraClass-INPE',
    imagem: inhagapi,
    coords: [-47.93, -1.40],
  },
  {
    titulo: 'Cartografia Participativa da Vila Nazaré do Auí-Açu',
    curto: 'Vila Nazaré do Auí-Açu',
    local: 'Tailândia — PA',
    tema: 'Cartografia social',
    descricao:
      'Mapas "antes" e "atualmente" construídos com a comunidade, mostrando residências, rios, estradas e o avanço das fazendas. Projeto "Oil Palm in Water Territories" (Queen\'s University, UFPA e UEPA).',
    fontes: 'Mapeamento participativo com a comunidade',
    imagem: vilaNazare,
    coords: [-48.82, -2.70],
  },
  {
    titulo: 'Uso e Cobertura da Terra — Tailândia (2022)',
    curto: 'Tailândia (uso da terra)',
    local: 'Tailândia — PA',
    tema: 'Uso e cobertura',
    ano: '2024',
    descricao:
      'Distribuição de floresta, pastagem, dendê e soja no município, com a localização da Vila Nazaré do Auí-Açu e da Comunidade São Raimundo Nonato II.',
    fontes: 'MapBiomas (2022), IBGE (2023)',
    imagem: tailandiaUso,
    coords: [-48.95, -2.95],
  },
  {
    titulo: 'CAR — Condição dos Imóveis em São João da Ponta',
    curto: 'São João da Ponta (CAR)',
    local: 'São João da Ponta — PA',
    tema: 'Gestão territorial',
    ano: '2023',
    descricao:
      'Situação dos imóveis no Cadastro Ambiental Rural: aguardando análise, retificação, analisados com ou sem pendências e cancelados.',
    fontes: 'SEMAS-PA (2022), IBGE (2023), SICAR (2023)',
    imagem: saoJoaoCar,
    coords: [-47.92, -0.87],
  },
  {
    titulo: 'Monoculturas de Dendê e Soja — Tailândia (1985–1995)',
    curto: 'Tailândia (dendê e soja)',
    local: 'Tailândia — PA',
    tema: 'Análise temporal',
    ano: '2024',
    descricao:
      'Comparação entre 1985 e 1995 da expansão do dendê (de 8,69 km² para 379,54 km²) e do surgimento da soja no município.',
    fontes: 'MapBiomas (1985–1995), IBGE (2023)',
    imagem: monoculturas,
    coords: [-48.70, -3.10],
  },
  {
    titulo: 'Índice de Diferença Normalizada da Água (NDWI) — Bacia do Paracuri',
    curto: 'Bacia do Paracuri',
    local: 'Icoaraci, Belém — PA',
    tema: 'Sensoriamento remoto',
    descricao: 'Cálculo do NDWI a partir de imagens Landsat 8 para a bacia do Paracuri e o distrito de Icoaraci.',
    fontes: 'IBGE (2023), Satélite Landsat 8',
    imagem: paracuri,
    coords: [-48.47, -1.30],
  },
  {
    titulo: 'Localização do Assentamento Abril Vermelho',
    curto: 'Assentamento Abril Vermelho',
    local: 'Santa Bárbara do Pará — PA',
    tema: 'Localização',
    ano: '2024',
    descricao:
      'Mapa de localização do assentamento com vilas, escolas, portos, rodovias e fazendas do entorno, para pesquisa do PPGEDAM.',
    fontes: 'SEMAS-PA, IBGE (2023)',
    imagem: abrilVermelho,
    coords: [-48.29, -1.22],
  },
  {
    titulo: 'Clima da Região do Xingu',
    curto: 'Região do Xingu',
    local: 'Região do Xingu — PA',
    tema: 'Climatologia',
    ano: '2025',
    descricao: 'Isoietas de precipitação e temperatura média nos municípios da região do Xingu.',
    fontes: 'INPE (2025), IBGE (2023)',
    imagem: xingu,
    coords: [-52.21, -3.20],
  },
  {
    titulo: 'Uso e Cobertura da Terra — Município de Barcarena',
    curto: 'Barcarena',
    local: 'Barcarena — PA',
    tema: 'Uso e cobertura',
    descricao:
      'Classificação do uso da terra em Barcarena: formação florestal, mangue, floresta alagável, pastagem, mineração e área urbana.',
    fontes: 'IBGE (2023), MapBiomas (2024)',
    imagem: barcarena,
    coords: [-48.65, -1.55],
  },
];
