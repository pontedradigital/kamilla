import View from "@/views/Trabalhos";
import { meta } from "@/i18n/meta";
import { UI } from "@/i18n/ui";

export const metadata = meta("en", "/trabalhos", UI.en.work.title, UI.en.work.desc);

export default function Page() {
  return <View lang="en" />;
}
