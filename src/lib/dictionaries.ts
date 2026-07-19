import 'server-only';

const dictionaries = {
  fr: () => import('@/dictionaries/fr').then((module) => module.default),
  de: () => import('@/dictionaries/de').then((module) => module.default),
  it: () => import('@/dictionaries/it').then((module) => module.default),
  en: () => import('@/dictionaries/en').then((module) => module.default),
};

export const getDictionary = async (locale: string) => {
  if (locale in dictionaries) {
    return dictionaries[locale as keyof typeof dictionaries]();
  }
  return dictionaries.fr();
};
