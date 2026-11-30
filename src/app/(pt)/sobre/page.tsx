import View from "@/views/Sobre";
import { meta, PAGINAS } from "@/i18n/meta";

export const metadata = meta("pt", "/sobre", ...PAGINAS.sobre.pt);

export default function Page() {
  return <View lang="pt" />;
}
