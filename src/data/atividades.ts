// Eventos e voluntariado.
// Entradas com `rascunho: true` aparecem só em `npm run dev` e NÃO vão para o site publicado.
// Para publicar: preencha os campos e troque `rascunho` para false.

export interface Atividade {
  tipo: 'Congresso' | 'Voluntariado';
  nome: string;
  papel: string;
  local?: string;
  ano: string;
  rascunho?: boolean;
}

export const atividades: Atividade[] = [
  {
    tipo: 'Congresso',
    nome: 'XV Simpósio Nacional de Geomorfologia (SINAGEO)',
    papel: 'Apresentação de dois trabalhos completos',
    local: 'Natal, RN',
    ano: '2025',
  },
  {
    tipo: 'Congresso',
    nome: 'XX Simpósio Brasileiro de Geografia Física Aplicada (SBGFA)',
    papel: 'Apresentação de trabalho',
    ano: '2024',
  },
  {
    tipo: 'Congresso',
    nome: 'III Congresso Amazônia: Ambientes, Territórios e Desenvolvimento',
    papel: 'Organização dos anais',
    local: 'Belém, PA',
    ano: '2024',
  },
  {
    tipo: 'Voluntariado',
    nome: 'Greenpeace Brasil',
    papel: 'A PREENCHER: o que ela fez como voluntária',
    local: 'Belém, PA',
    ano: 'A PREENCHER',
    rascunho: true,
  },
];

export const atividadesVisiveis = atividades.filter((a) => !a.rascunho || import.meta.env.DEV);
