import View from "@/views/Home";
import { meta, PAGINAS } from "@/i18n/meta";

export const metadata = meta("en", "/", ...PAGINAS.home.en);

export default function Page() {
  return <View lang="en" />;
}
