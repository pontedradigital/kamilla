import View from "@/views/Trabalhos";
import { meta } from "@/i18n/meta";
import { UI } from "@/i18n/ui";

export const metadata = meta("es", "/trabalhos", UI.es.work.title, UI.es.work.desc);

export default function Page() {
  return <View lang="es" />;
}
