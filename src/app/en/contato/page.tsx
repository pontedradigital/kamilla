import View from "@/views/Contato";
import { meta, PAGINAS } from "@/i18n/meta";

export const metadata = meta("en", "/contato", ...PAGINAS.contato.en);

export default function Page() {
  return <View lang="en" />;
}
