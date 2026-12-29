// Áreas dos artigos (nome, endereço, ícone). Separado de blog-articles.ts em 28/12/2026 para as telas que
// só precisam do nome da área não baixarem o texto de todos os artigos.
export interface NicheInfo {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  color: string;
}

export const niches: NicheInfo[] = [
  {
    id: 'trabalhista',
    name: 'Direito Trabalhista',
    slug: 'trabalhista',
    description: 'Demissão, horas extras, acidente de trabalho, assédio moral e outros direitos trabalhistas.',
    icon: 'Briefcase',
    color: 'blue',
  },
  {
    id: 'familia',
    name: 'Direito de Família',
    slug: 'familia',
    description: 'Divórcio, pensão alimentícia, guarda de filhos, união estável e questões familiares.',
    icon: 'Users',
    color: 'pink',
  },
  {
    id: 'civil',
    name: 'Direito Civil',
    slug: 'civil',
    description: 'Cobrança de dívidas, danos morais, contratos, despejo e relações civis.',
    icon: 'Scale',
    color: 'amber',
  },
  {
    id: 'previdenciario',
    name: 'Direito Previdenciário',
    slug: 'previdenciario',
    description: 'Aposentadoria, auxílio-doença, BPC/LOAS e benefícios do INSS.',
    icon: 'Shield',
    color: 'green',
  },
  {
    id: 'penal',
    name: 'Direito Penal',
    slug: 'penal',
    description: 'Defesa criminal, habeas corpus, violência doméstica e crimes em geral.',
    icon: 'Gavel',
    color: 'red',
  },
  {
    id: 'consumidor',
    name: 'Direito do Consumidor',
    slug: 'consumidor',
    description: 'Atraso de voos, negativação indevida, planos de saúde e relações de consumo.',
    icon: 'ShoppingBag',
    color: 'purple',
  },
];

export function getNicheInfo(nicheId: string): NicheInfo | undefined {
  return niches.find((niche) => niche.id === nicheId);
}
