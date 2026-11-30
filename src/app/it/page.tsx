import View from "@/views/Home";
import { meta, PAGINAS } from "@/i18n/meta";

export const metadata = meta("it", "/", ...PAGINAS.home.it);

export default function Page() {
  return <View lang="it" />;
}
