import View from "@/views/Contato";
import { meta, PAGINAS } from "@/i18n/meta";

export const metadata = meta("es", "/contato", ...PAGINAS.contato.es);

export default function Page() {
  return <View lang="es" />;
}
