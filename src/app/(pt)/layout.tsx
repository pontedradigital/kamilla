import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { UI } from "@/i18n/ui";

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <a className="skip" href="#conteudo">{UI.pt.skip}</a>
      <Header lang="pt" />
      <main id="conteudo">{children}</main>
      <Footer lang="pt" />
    </>
  );
}
