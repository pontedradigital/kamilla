import type { Metadata } from "next";
import { notFound } from "next/navigation";
import View from "@/views/Projeto";
import { local, porSlug, projetos } from "@/data/projetos";
import { meta } from "@/i18n/meta";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projetos.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const base = porSlug((await params).slug);
  if (!base) return {};
  const p = local(base, "pt");
  return meta("pt", `/trabalhos/${p.slug}`, `${p.nome} · ${p.escopo} · Kamilla Emilia`, p.visaoGeral[0], {
    openGraph: { images: [{ url: p.capa.src, width: p.capa.w, height: p.capa.h }] },
  });
}

export default async function Page({ params }: Props) {
  const base = porSlug((await params).slug);
  if (!base) notFound();
  return <View base={base} lang="pt" />;
}
