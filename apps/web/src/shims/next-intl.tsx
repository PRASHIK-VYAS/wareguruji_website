import { createContext, useContext, type ReactNode } from 'react';

type Bag = Record<string, any>;
const IntlCtx = createContext<{ locale: string; messages: Bag }>({ locale: 'mr', messages: {} });

export function NextIntlClientProvider({
  locale,
  messages,
  children,
}: {
  locale: string;
  messages: Bag;
  children: ReactNode;
}) {
  return <IntlCtx.Provider value={{ locale, messages }}>{children}</IntlCtx.Provider>;
}

export function useLocale() {
  return useContext(IntlCtx).locale;
}

export function useTranslations(namespace?: string) {
  const { messages } = useContext(IntlCtx);
  const bag = namespace ? messages?.[namespace] || {} : messages;
  return (key: string) => {
    const value = key.split('.').reduce((acc: any, part) => acc?.[part], bag);
    return typeof value === 'string' ? value : key;
  };
}

export function useMessages() {
  return useContext(IntlCtx).messages;
}
