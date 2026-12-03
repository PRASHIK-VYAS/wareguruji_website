export function setRequestLocale(_locale?: string) {}

export async function getMessages() {
  return {};
}

export async function getTranslations(_opts?: { locale?: string; namespace?: string }) {
  return (key: string) => key;
}
