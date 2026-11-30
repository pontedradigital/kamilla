import View from "@/views/Sobre";
import { meta, PAGINAS } from "@/i18n/meta";

export const metadata = meta("en", "/sobre", ...PAGINAS.sobre.en);

export default function Page() {
  return <View lang="en" />;
}
