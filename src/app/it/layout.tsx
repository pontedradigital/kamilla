import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { UI } from "@/i18n/ui";

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div lang="it">
      <a className="skip" href="#conteudo">{UI.it.skip}</a>
      <Header lang="it" />
      <main id="conteudo">{children}</main>
      <Footer lang="it" />
    </div>
  );
}
