import View from "@/views/Trabalhos";
import { meta } from "@/i18n/meta";
import { UI } from "@/i18n/ui";

export const metadata = meta("it", "/trabalhos", UI.it.work.title, UI.it.work.desc);

export default function Page() {
  return <View lang="it" />;
}
