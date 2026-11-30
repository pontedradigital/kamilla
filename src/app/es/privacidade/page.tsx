import View from "@/views/Privacidade";
import { meta, PAGINAS } from "@/i18n/meta";

export const metadata = meta("es", "/privacidade", ...PAGINAS.privacidade.es);

export default function Page() {
  return <View lang="es" />;
}
