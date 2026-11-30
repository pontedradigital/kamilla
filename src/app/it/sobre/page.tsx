import View from "@/views/Sobre";
import { meta, PAGINAS } from "@/i18n/meta";

export const metadata = meta("it", "/sobre", ...PAGINAS.sobre.it);

export default function Page() {
  return <View lang="it" />;
}
