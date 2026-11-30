import View from "@/views/Contato";
import { meta, PAGINAS } from "@/i18n/meta";

export const metadata = meta("it", "/contato", ...PAGINAS.contato.it);

export default function Page() {
  return <View lang="it" />;
}
