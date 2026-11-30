import View from "@/views/Home";
import { meta, PAGINAS } from "@/i18n/meta";

export const metadata = meta("es", "/", ...PAGINAS.home.es);

export default function Page() {
  return <View lang="es" />;
}
