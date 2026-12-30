import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Header } from "@/components/header";
import { MaterialImage } from "@/components/material-image";
import { loadImageCatalog } from "@/lib/catalog-server";
import { matchCatalog, type CatalogMaterial } from "@/lib/image-catalog";
import { categoryImage } from "@/lib/material-images";
import { getCategoryImages } from "@/lib/category-images";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit", month: "short", year: "numeric", timeZone: "UTC",
});
const DAY_IN_MS = 1000 * 60 * 60 * 24;
const UUID_PATTERN = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;

type Relation<T> = T | T[] | null;
type Material = CatalogMaterial & {
  categoria: string | null;
  unidade_medida: string | null;
  imagem_url: string | null;
  imagem_ean_url: string | null;
};
type Offer = {
  valor: number | string;
  data_atualizacao: string;
  lojas: Relation<{
    nome: string;
    cidade: string;
    contato: string | null;
    frete_fixo: number | string | null;
    frete_gratis_acima: number | string | null;
  }>;
};

function firstRelation<T>(relation: Relation<T>): T | null {
  return Array.isArray(relation) ? relation[0] ?? null : relation;
}

function getUpdateLabel(updatedAt: string) {
  const date = new Date(updatedAt);
  if (Number.isNaN(date.getTime())) return { label: "Data de atualização não disponível", isOld: false };
  const days = Math.max(0, Math.floor((Date.now() - date.getTime()) / DAY_IN_MS));
  if (days > 30) return { label: `Atualizado há ${days} dias — o preço pode ter mudado`, isOld: true };
  if (days === 0) return { label: "Atualizado hoje", isOld: false };
  if (days === 1) return { label: "Atualizado há 1 dia", isOld: false };
  return { label: `Atualizado em ${dateFormatter.format(date)}`, isOld: false };
}

async function getProduct(id: string) {
  const supabase = await createClient();
  const { data: material, error } = await supabase
    .from("materiais")
    .select("id,nome,categoria,unidade_medida,ean,catalogo_sku,imagem_url,imagem_ean_url")
    .eq("id", id)
    .maybeSingle();
  if (error || !material) return null;

  const { data: offers } = await supabase
    .from("precos")
    .select("valor,data_atualizacao,lojas!inner(nome,cidade,contato,frete_fixo,frete_gratis_acima)")
    .eq("material_id", id)
    .order("valor", { ascending: true });

  return { material: material as Material, offers: (offers ?? []) as Offer[] };
}

type PageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  if (!UUID_PATTERN.test(id)) return { title: "Produto não encontrado | ObraSearch" };
  const result = await getProduct(id);
  if (!result) return { title: "Produto não encontrado | ObraSearch" };
  const bestStore = firstRelation(result.offers[0]?.lojas ?? null);
  const description = [result.material.categoria, bestStore?.cidade].filter(Boolean).join(" · ");
  return {
    title: `${result.material.nome} | ObraSearch`,
    description: description || `Informações e ofertas de ${result.material.nome} no ObraSearch.`,
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { id } = await params;
  if (!UUID_PATTERN.test(id)) notFound();

  const result = await getProduct(id);
  if (!result) notFound();

  const [catalog, categoryImages] = await Promise.all([
    loadImageCatalog().catch(() => []),
    getCategoryImages(),
  ]);
  const { material, offers } = result;
  const catalogEntry = matchCatalog(material, catalog).entry;
  const categoryUrl = categoryImage(material.categoria ?? "", categoryImages);
  const bestPrice = offers.length ? Number(offers[0].valor) : null;

  const details = [
    ["Marca", catalogEntry?.marca],
    ["Linha", catalogEntry?.linha],
    ["Especificação técnica", catalogEntry?.especificacao_tecnica],
    ["Cor", catalogEntry?.cor],
    ["Peso", catalogEntry?.peso],
    ["EAN", material.ean],
  ] as const;

  return (
    <>
      <Header />
      <main className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <Link href="/" className="inline-flex text-sm font-bold text-ash underline-offset-4 hover:text-carbon hover:underline">
          ← Voltar à busca
        </Link>

        <section className="mt-6 grid gap-8 border-b border-mist pb-8 md:grid-cols-[minmax(0,420px)_1fr] md:gap-10">
          <div className="flex items-start justify-center bg-paper p-4 sm:p-6">
            <MaterialImage
              name={material.nome}
              upload={material.imagem_url}
              catalog={catalogEntry?.imagem_url}
              ean={material.imagem_ean_url}
              category={categoryUrl}
              className="w-full max-w-md"
            />
          </div>

          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-ash">{material.categoria || "Material de construção"}</p>
            <h1 className="mt-2 text-2xl font-bold leading-tight text-carbon sm:text-3xl">{material.nome}</h1>
            <p className="mt-3 text-sm text-ash">
              {[material.categoria, material.unidade_medida].filter(Boolean).join(" · ") || "Unidade não informada"}
            </p>
            {details.some(([, value]) => Boolean(value?.trim())) && (
              <dl className="mt-6 grid gap-3 border-t border-mist pt-5 sm:grid-cols-2">
                {details.filter(([, value]) => Boolean(value?.trim())).map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-xs font-bold uppercase tracking-wide text-ash">{label}</dt>
                    <dd className="mt-1 text-sm text-carbon">{value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </section>

        <section className="py-8">
          <div className="flex flex-col gap-1 border-b border-carbon pb-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-ash">Compare nas lojas</p>
              <h2 className="mt-1 text-xl font-bold text-carbon">Ofertas deste produto</h2>
            </div>
            <p className="text-xs text-ash">{offers.length} {offers.length === 1 ? "oferta encontrada" : "ofertas encontradas"}</p>
          </div>

          {offers.length === 0 ? (
            <div className="mt-4 border border-mist bg-paper px-4 py-10 text-center sm:px-6">
              <h3 className="text-base font-bold text-carbon">Ainda não há preços para este produto</h3>
              <p className="mt-2 text-sm text-ash">Nenhuma loja cadastrou uma oferta para este material até o momento.</p>
            </div>
          ) : (
            <ul className="mt-4 space-y-3">
              {offers.map((offer, index) => {
                const store = firstRelation(offer.lojas);
                const price = Number(offer.valor);
                const update = getUpdateLabel(offer.data_atualizacao);
                const freight = store?.frete_fixo != null ? Number(store.frete_fixo) : null;
                const freeAbove = store?.frete_gratis_acima != null ? Number(store.frete_gratis_acima) : null;
                const isBestPrice = index === 0 && Number.isFinite(bestPrice) && price === bestPrice;
                return (
                  <li key={`${store?.nome ?? "loja"}-${offer.data_atualizacao}-${index}`} className={`flex flex-col gap-4 border bg-paper p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5 ${isBestPrice ? "border-orange" : "border-mist"}`}>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-bold text-carbon">{store?.nome ?? "Loja não identificada"}</h3>
                        {isBestPrice && (
                          <span className="border border-orange px-2 py-1 text-xs font-bold text-orange">Melhor preço</span>
                        )}
                      </div>
                      <p className="mt-1 text-sm text-ash">{store?.cidade ?? "Cidade não informada"}</p>
                      <p className={`mt-2 text-xs ${update.isOld ? "font-bold text-carbon" : "text-ash"}`}>
                        {update.label}{update.isOld && <span className="sr-only">. Preço desatualizado.</span>}
                      </p>
                      {(freight !== null || freeAbove !== null) && (
                        <p className="mt-2 text-xs text-ash">
                          {freight !== null && Number.isFinite(freight) ? `Frete: ${currency.format(freight)}` : null}
                          {freight !== null && freeAbove !== null ? " · " : null}
                          {freeAbove !== null && Number.isFinite(freeAbove) ? `Frete grátis acima de ${currency.format(freeAbove)}` : null}
                        </p>
                      )}
                      {store?.contato && <p className="mt-2 text-xs text-ash">Contato: <span className="font-bold text-carbon">{store.contato}</span></p>}
                    </div>
                    <p className={`shrink-0 text-2xl font-bold ${isBestPrice ? "text-orange" : "text-carbon"}`}>{Number.isFinite(price) ? currency.format(price) : "Preço indisponível"}</p>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </main>
    </>
  );
}
