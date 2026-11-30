import View from "@/views/Privacidade";
import { meta, PAGINAS } from "@/i18n/meta";

export const metadata = meta("pt", "/privacidade", ...PAGINAS.privacidade.pt);

export default function Page() {
  return <View lang="pt" />;
}
