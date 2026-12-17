export const galleryUI = {
  pt: {
    gallery: "Imagens do projeto",
    close: "Fechar",
    enlarge: "Abrir em tamanho original",
    previous: "Imagem anterior",
    next: "Próxima imagem",
  },
  en: {
    gallery: "Project gallery",
    close: "Close",
    enlarge: "Open full size",
    previous: "Previous image",
    next: "Next image",
  },
};
export type UI = (typeof galleryUI)[keyof typeof galleryUI];
