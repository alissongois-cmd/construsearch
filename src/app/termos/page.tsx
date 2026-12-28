import { Header } from "@/components/header";

export const metadata = {
  title: "Termos de uso | ObraSearch",
  description: "Conheça as regras de utilização do ObraSearch.",
};

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-[900px] px-4 py-10 sm:px-6 sm:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-ash">Informações legais</p>
        <h1 className="mt-3 text-3xl font-bold text-carbon">Termos de uso</h1>
        <p className="mt-3 text-sm text-ash">Última atualização: 28 de dezembro de 2026</p>
        <div className="mt-8 space-y-7 text-sm leading-relaxed text-ash">
          <section><h2 className="text-lg font-bold text-carbon">1. O que é o ObraSearch</h2><p className="mt-2">O ObraSearch é uma vitrine digital para consulta e comparação de preços de materiais de construção. Não somos uma loja, não vendemos produtos, não realizamos entregas e não recebemos pagamentos pelas compras feitas entre clientes e lojas.</p></section>
          <section><h2 className="text-lg font-bold text-carbon">2. Informações de produtos, preços e estoque</h2><p className="mt-2">Os dados de produtos, preços e disponibilidade são informados pelas próprias lojas. Essas informações podem mudar a qualquer momento. A referência exibida é a data de atualização apresentada junto à oferta; confirme o preço e o estoque diretamente com a loja antes de comprar.</p></section>
          <section><h2 className="text-lg font-bold text-carbon">3. Frete e negociação</h2><p className="mt-2">Qualquer valor ou condição de frete exibido é uma estimativa informada pela loja e deve ser confirmado com ela. A negociação, a confirmação do pedido, o pagamento, a garantia e a entrega são tratados diretamente entre cliente e loja.</p></section>
          <section><h2 className="text-lg font-bold text-carbon">4. Responsabilidades</h2><p className="mt-2">As lojas são responsáveis pela exatidão e atualização das informações que fornecem, bem como pelo atendimento e cumprimento das ofertas que confirmarem. Os usuários devem conferir as condições diretamente com a loja. O ObraSearch busca organizar e apresentar as informações recebidas, mas não controla estoque, preços ou operações dos estabelecimentos.</p></section>
          <section><h2 className="text-lg font-bold text-carbon">5. Uso permitido</h2><p className="mt-2">Não é permitido enviar dados falsos, tentar acessar áreas sem autorização, prejudicar o funcionamento do serviço ou realizar scraping abusivo, automatizado ou em volume que comprometa a plataforma. O uso deve respeitar a legislação aplicável e os direitos de terceiros.</p></section>
          <section><h2 className="text-lg font-bold text-carbon">6. Alterações</h2><p className="mt-2">Estes termos podem ser atualizados para refletir mudanças no serviço ou na legislação. A versão vigente será publicada nesta página, com sua data de atualização.</p></section>
          <section><h2 className="text-lg font-bold text-carbon">7. Responsável e contato</h2><p className="mt-2">Responsável: Alisson Gois, estudante de Engenharia Civil da UNESP, responsável pelo projeto ObraSearch, atualmente em fase de desenvolvimento e validação (protótipo), ainda sem CNPJ. Cidade/UF: Ilha Solteira/SP. Para dúvidas sobre estes termos, entre em contato: contato.obrasearch@gmail.com.</p></section>
        </div>
      </main>
    </>
  );
}
