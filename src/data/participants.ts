export interface Participant {
  name: string;
  role: string;
  photo?: string;
}

// Adicione aqui as pessoas que participaram da IWETI.
// As fotos devem ficar em public/assets/images/ e usar o caminho /assets/images/arquivo.jpg.
export const participants: Participant[] = [
  { name: 'Nicolas Santos', role: 'Desenvolvedor' },
  { name: 'Vitor Nunes', role: 'Comunicador' },
  { name: 'Guilherme Pires', role: 'Desenvolvedor' },
];
