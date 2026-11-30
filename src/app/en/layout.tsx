import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { UI } from "@/i18n/ui";

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div lang="en">
      <a className="skip" href="#conteudo">{UI.en.skip}</a>
      <Header lang="en" />
      <main id="conteudo">{children}</main>
      <Footer lang="en" />
    </div>
  );
}
