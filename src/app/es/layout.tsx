import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { UI } from "@/i18n/ui";

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div lang="es">
      <a className="skip" href="#conteudo">{UI.es.skip}</a>
      <Header lang="es" />
      <main id="conteudo">{children}</main>
      <Footer lang="es" />
    </div>
  );
}
