import View from "@/views/Privacidade";
import { meta, PAGINAS } from "@/i18n/meta";

export const metadata = meta("it", "/privacidade", ...PAGINAS.privacidade.it);

export default function Page() {
  return <View lang="it" />;
}
