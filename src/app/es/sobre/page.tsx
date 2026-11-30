import View from "@/views/Sobre";
import { meta, PAGINAS } from "@/i18n/meta";

export const metadata = meta("es", "/sobre", ...PAGINAS.sobre.es);

export default function Page() {
  return <View lang="es" />;
}
