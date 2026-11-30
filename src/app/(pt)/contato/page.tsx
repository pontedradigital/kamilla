import View from "@/views/Contato";
import { meta, PAGINAS } from "@/i18n/meta";

export const metadata = meta("pt", "/contato", ...PAGINAS.contato.pt);

export default function Page() {
  return <View lang="pt" />;
}
