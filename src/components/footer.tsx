import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-carbon bg-carbon text-white">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-4 py-7 text-sm sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="flex flex-col gap-2">
          <Link href="/" aria-label="ObraSearch" className="w-fit">
            <img
              src="/obrasearch-logo-fundo-escuro.PNG"
              alt="ObraSearch"
              className="h-8 w-auto object-contain sm:h-11"
            />
          </Link>
          <p className="text-xs text-gray-300">Pesquisa e comparação de materiais de construção.</p>
        </div>
        <nav aria-label="Links institucionais" className="flex flex-wrap gap-x-5 gap-y-2">
          <Link href="/vender" className="font-semibold text-white underline-offset-4 hover:text-orange hover:underline">Quer vender no ObraSearch?</Link>
          <Link href="/termos" className="text-gray-300 underline-offset-4 hover:text-orange hover:underline">Termos de uso</Link>
          <Link href="/privacidade" className="text-gray-300 underline-offset-4 hover:text-orange hover:underline">Privacidade</Link>
        </nav>
      </div>
    </footer>
  );
}
