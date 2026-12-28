import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-carbon bg-paper">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-4 py-6 text-sm sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <p className="text-xs text-ash">ObraSearch · Pesquisa e comparação de materiais de construção.</p>
        <nav aria-label="Links institucionais" className="flex flex-wrap gap-x-5 gap-y-2">
          <Link href="/vender" className="font-semibold text-carbon underline-offset-4 hover:underline">Quer vender no ObraSearch?</Link>
          <Link href="/termos" className="text-ash underline-offset-4 hover:text-carbon hover:underline">Termos de uso</Link>
          <Link href="/privacidade" className="text-ash underline-offset-4 hover:text-carbon hover:underline">Privacidade</Link>
        </nav>
      </div>
    </footer>
  );
}
