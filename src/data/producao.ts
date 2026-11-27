// Produção acadêmica, conforme o Currículo Lattes (atualizado em 18/10/2026).

export interface Producao {
  tipo: string;
  titulo: string;
  onde: string;
  ano: string;
}

export const producao: Producao[] = [
  {
    tipo: 'Trabalho completo',
    titulo: 'Bacias hidrográficas em contexto urbano: geomorfologia e gestão de rios de Belém/PA',
    onde: 'XV Simpósio Nacional de Geomorfologia (SINAGEO), Natal',
    ano: '2025',
  },
  {
    tipo: 'Trabalho completo',
    titulo: 'Riscos geomorfológicos e socioambientais na bacia urbana do Murucutu, Belém-PA',
    onde: 'XV Simpósio Nacional de Geomorfologia (SINAGEO), Natal',
    ano: '2025',
  },
  {
    tipo: 'Artigo',
    titulo:
      'Geomorfologia e Estudos Amazônicos: uma breve análise acerca de novas metodologias do ensino de geomorfologia no ensino básico público em Belém/PA',
    onde: 'Anais do XX SBGFA',
    ano: '2024',
  },
  {
    tipo: 'Organização',
    titulo: 'Anais do III Congresso Amazônia: Ambientes, Territórios e Desenvolvimento',
    onde: 'NUMA/UFPA, Belém',
    ano: '2024',
  },
  {
    tipo: 'Capítulo de livro',
    titulo: 'Geodiversidade e territorialidade na atividade pesqueira da Ilha de Cotijuba, Belém, Pará',
    onde: 'Editora e-Publicar',
    ano: '2023',
  },
];

export const resumos = [
  'A inserção de geotecnologias: mapas tridimensionais no ensino de temáticas físico-naturais no Instituto Federal do Pará (2024)',
  'Geomorfologia ambiental e uso do solo na Ilha de Colares, Pará (2024)',
  'Geomorfologia e Estudos Amazônicos: novas metodologias do ensino de geomorfologia em Belém/PA (2024)',
];
