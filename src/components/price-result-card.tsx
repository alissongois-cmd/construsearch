import Link from "next/link";
import { MaterialImage } from "./material-image";
const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const DAY_IN_MS = 1000 * 60 * 60 * 24;

function getUpdateLabel(updatedAt: string) {
  const date = new Date(updatedAt);

  if (Number.isNaN(date.getTime())) {
    return { label: "Data de atualização não disponível", isOld: false };
  }

  const days = Math.max(0, Math.floor((Date.now() - date.getTime()) / DAY_IN_MS));

  if (days > 30) {
    return {
      label: `Atualizado há ${days} dias — o preço pode ter mudado`,
      isOld: true,
    };
  }

  if (days === 0) return { label: "Atualizado hoje", isOld: false };
  if (days === 1) return { label: "Atualizado há 1 dia", isOld: false };

  return {
    label: `Atualizado em ${dateFormatter.format(date)}`,
    isOld: false,
  };
}

type PriceResultCardProps = {
  material: string;
  imageUrl: string | null;
  eanImageUrl?: string | null;
  catalogImageUrl?: string | null;
  categoryImageUrl?: string | null;
  store: string;
  city: string;
  price: number;
  updatedAt: string;
  isBestPrice: boolean;
  href?: string;
};

export function PriceResultCard({
  material,
  imageUrl,
  eanImageUrl,
  catalogImageUrl,
  categoryImageUrl,
  store,
  city,
  price,
  updatedAt,
  isBestPrice,
  href,
}: PriceResultCardProps) {
  const update = getUpdateLabel(updatedAt);

  return (
    <li
      className={`relative flex min-h-44 flex-col justify-between border border-mist bg-paper p-4 sm:p-5 ${
        isBestPrice ? "border-l-[3px] border-l-orange" : ""
      }`}
    >
      <div className="flex items-start gap-3 sm:gap-4">
        {href ? (
          <Link href={href} aria-label={material} className="rounded-sm outline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-carbon">
            <MaterialImage name={material} upload={imageUrl} ean={eanImageUrl} catalog={catalogImageUrl} category={categoryImageUrl} className="w-20 sm:w-24" />
          </Link>
        ) : (
          <MaterialImage name={material} upload={imageUrl} ean={eanImageUrl} catalog={catalogImageUrl} category={categoryImageUrl} className="w-20 sm:w-24" />
        )}
        <div className="min-w-0 flex-1">
          <div className="flex flex-col items-start gap-2 sm:flex-row sm:justify-between">
            <h3 className="text-base font-bold leading-snug text-carbon">
              {href ? <Link href={href} className="rounded-sm underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-carbon">{material}</Link> : material}
            </h3>
            {isBestPrice && (
              <span className="shrink-0 border border-orange px-2 py-1 text-xs font-bold text-orange">
                Melhor preço
              </span>
            )}
          </div>
          <p className="mt-3 text-sm text-ash">
            <span className="font-bold text-carbon">{store}</span>
            <span aria-hidden="true"> · </span>
            {city}
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-1 border-t border-mist pt-3">
        <p
          className={`text-xl font-bold leading-snug ${isBestPrice ? "text-orange" : "text-carbon"}`}
        >
          {Number.isFinite(price) ? currency.format(price) : "Preço indisponível"}
        </p>
        <p className="text-xs leading-relaxed text-ash">
          {update.label}
          {update.isOld && <span className="sr-only">. Preço desatualizado.</span>}
        </p>
      </div>
    </li>
  );
}
