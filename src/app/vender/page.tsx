import Link from "next/link";
import { Header } from "@/components/header";

export const metadata = {
  title: "Quer vender no ObraSearch? | ObraSearch",
  description: "Conheça o piloto do ObraSearch para depósitos de Ilha Solteira, Araçatuba e Andradina.",
};

const steps = [
  "Fale com a equipe do ObraSearch para demonstrar seu interesse.",
  "Receba a planilha simples para preencher os produtos, preços e estoques.",
  "Devolva a planilha preenchida para conferência.",
  "Confira as informações. Só publicamos os preços depois da sua autorização.",
];

const faqs = [
  ["Quanto custa participar?", "O piloto é gratuito para os primeiros depósitos, sem compromisso. Você pode sair quando quiser."],
  ["Quem atualiza os preços?", "A loja informa os preços e estoques na planilha. A publicação acontece depois da conferência e autorização da própria loja."],
  ["Se o preço mudar, meu concorrente vai ver?", "Os preços autorizados ficam visíveis na vitrine pública, junto com o nome da loja, a cidade e a data de atualização. Considere isso antes de autorizar cada publicação."],
];

export default function SellPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-[900px] px-4 py-10 sm:px-6 sm:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-ash">Para depósitos e lojas</p>
        <h1 className="mt-3 text-3xl font-bold leading-tight text-carbon sm:text-4xl">Quer vender no ObraSearch?</h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ash">
          O ObraSearch quer ser a vitrine dos depósitos da região, começando por Ilha Solteira, Araçatuba e Andradina. A ideia é ajudar clientes a encontrar materiais e comparar ofertas, enquanto o atendimento e a venda continuam sendo da sua loja.
        </p>

        <section className="mt-10 border-y border-mist py-7">
          <h2 className="text-xl font-bold text-carbon">Sem trabalho com fotos e descrições</h2>
          <p className="mt-3 leading-relaxed text-ash">
            Nosso catálogo já reúne nomes e imagens de materiais. Você não precisa fotografar nem escrever a descrição de cada item: basta preencher uma planilha simples com os preços e estoques que deseja informar.
          </p>
          <p className="mt-3 leading-relaxed text-ash">
            Nenhum preço é publicado sem sua autorização. Quando uma oferta aparece, ela identifica sua loja, a cidade e a data da última atualização. O cliente entra em contato diretamente pelo WhatsApp da loja; a negociação, o pagamento, a entrega e a venda são responsabilidade da loja.
          </p>
          <p className="mt-3 font-semibold leading-relaxed text-carbon">
            O piloto será gratuito para os primeiros depósitos, sem compromisso. Você pode deixar de participar quando quiser.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-carbon">Como participar</h2>
          <ol className="mt-5 space-y-4">
            {steps.map((step, index) => (
              <li key={step} className="flex gap-4 border-b border-mist pb-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-carbon text-sm font-bold text-carbon">{index + 1}</span>
                <p className="pt-1 text-sm leading-relaxed text-ash">{step}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-carbon">Perguntas frequentes</h2>
          <dl className="mt-4 divide-y divide-mist border-y border-mist">
            {faqs.map(([question, answer]) => (
              <div key={question} className="py-4">
                <dt className="font-bold text-carbon">{question}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-ash">{answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-10 border border-mist bg-paper p-5 sm:p-7">
          <h2 className="text-xl font-bold text-carbon">Vamos conversar?</h2>
          <p className="mt-2 text-sm leading-relaxed text-ash">Envie uma mensagem para a equipe do ObraSearch ou faça seu cadastro para começar.</p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Link href="/cadastrar-produto" className="inline-flex min-h-11 items-center justify-center rounded-[4px] bg-carbon px-5 py-3 text-sm font-bold text-white hover:opacity-90">Quero cadastrar minha loja</Link>
            <a href="mailto:%5BSEU%20E-MAIL%20DE%20CONTATO%5D" className="inline-flex min-h-11 items-center justify-center rounded-[4px] border border-carbon px-5 py-3 text-sm font-bold text-carbon hover:bg-mist">Falar com a equipe</a>
          </div>
          {/* TODO: inserir link/número oficial de WhatsApp quando o canal de atendimento estiver definido. */}
        </section>
      </main>
    </>
  );
}
