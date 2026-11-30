import View from "@/views/Privacidade";
import { meta, PAGINAS } from "@/i18n/meta";

export const metadata = meta("en", "/privacidade", ...PAGINAS.privacidade.en);

export default function Page() {
  return <View lang="en" />;
}
