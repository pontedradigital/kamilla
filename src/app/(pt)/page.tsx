import View from "@/views/Home";
import { meta, PAGINAS } from "@/i18n/meta";

export const metadata = meta("pt", "/", ...PAGINAS.home.pt);

export default function Page() {
  return <View lang="pt" />;
}
