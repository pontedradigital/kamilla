import View from "@/views/Trabalhos";
import { meta } from "@/i18n/meta";
import { UI } from "@/i18n/ui";

export const metadata = meta("pt", "/trabalhos", UI.pt.work.title, UI.pt.work.desc);

export default function Page() {
  return <View lang="pt" />;
}
