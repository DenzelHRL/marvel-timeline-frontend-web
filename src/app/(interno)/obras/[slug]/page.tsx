import { DetalheObra } from "./DetalheObra";

type ObraDetalhePageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ObraDetalhePage({ params }: ObraDetalhePageProps) {
  const { slug } = await params;

  return <DetalheObra slug={slug} />;
}
