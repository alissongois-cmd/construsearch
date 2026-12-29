import { Header } from "@/components/header";

export const metadata = {
  title: "Política de privacidade | ObraSearch",
  description: "Saiba como o ObraSearch trata dados pessoais de acordo com a LGPD.",
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-[900px] px-4 py-10 sm:px-6 sm:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-ash">Seus dados</p>
        <h1 className="mt-3 text-3xl font-bold text-carbon">Política de privacidade</h1>
        <p className="mt-3 text-sm text-ash">Última atualização: 28 de dezembro de 2026</p>
        <div className="mt-8 space-y-7 text-sm leading-relaxed text-ash">
          <section><h2 className="text-lg font-bold text-carbon">1. Quem trata os dados</h2><p className="mt-2">O ObraSearch é um projeto de Alisson Gois, estudante de Engenharia Civil da UNESP, responsável pelo projeto ObraSearch, atualmente em fase de desenvolvimento e validação (protótipo), ainda sem CNPJ. Cidade/UF: Ilha Solteira/SP. Contato para assuntos de privacidade: contato.obrasearch@gmail.com.</p></section>
          <section><h2 className="text-lg font-bold text-carbon">2. Quais dados podemos coletar e por quê</h2><ul className="mt-2 list-disc space-y-2 pl-5">
            <li><strong className="text-carbon">Cadastro e conta:</strong> dados fornecidos ao criar e acessar uma conta, usados para identificar o usuário, manter o acesso e prestar os recursos solicitados.</li>
            <li><strong className="text-carbon">Dados da loja e dos produtos:</strong> nome e informações comerciais da loja, catálogo, preços, estoque e dados enviados em formulários ou planilhas, usados para cadastrar e exibir ofertas.</li>
            <li><strong className="text-carbon">CEP e lista de compras:</strong> quando informados pelo usuário, podem ser usados para contextualizar a busca, organizar a lista e apoiar a consulta de ofertas e frete.</li>
            <li><strong className="text-carbon">Dados técnicos básicos:</strong> informações técnicas necessárias ao funcionamento, segurança, diagnóstico e prevenção de abuso do serviço, conforme os registros gerados pela infraestrutura.</li>
          </ul></section>
          <section><h2 className="text-lg font-bold text-carbon">3. Compartilhamento</h2><p className="mt-2">Não vendemos dados pessoais. Quando o usuário escolhe chamar uma loja pelo WhatsApp, as informações incluídas voluntariamente na mensagem ou compartilhadas nesse contato são encaminhadas à loja escolhida. Também pode haver tratamento por fornecedores de infraestrutura necessários para operar o serviço, conforme suas funções e obrigações de segurança e confidencialidade.</p></section>
          <section><h2 className="text-lg font-bold text-carbon">4. Cookies e tecnologias semelhantes</h2><p className="mt-2">O serviço utiliza cookies técnicos necessários à autenticação e manutenção da sessão, quando aplicável. Na revisão do código desta versão não foi identificado mecanismo próprio de publicidade ou analytics baseado em cookies. Configurações e serviços externos podem mudar; esta seção deverá ser atualizada se novas tecnologias forem adicionadas.</p></section>
          <section><h2 className="text-lg font-bold text-carbon">5. Seus direitos</h2><p className="mt-2">Nos termos da LGPD, você pode solicitar confirmação do tratamento, acesso, correção de dados incompletos ou desatualizados e exclusão de dados, observadas as hipóteses legais de conservação. Para fazer um pedido, informe o que deseja e um meio para localizar sua conta pelo contato contato.obrasearch@gmail.com. Poderemos pedir informações razoáveis para confirmar sua identidade e proteger seus dados.</p></section>
          <section><h2 className="text-lg font-bold text-carbon">6. Segurança e retenção</h2><p className="mt-2">Adotamos medidas técnicas e organizacionais compatíveis com a operação do serviço para proteger as informações. Os dados são mantidos pelo período necessário às finalidades informadas e para cumprir obrigações legais ou resolver questões legítimas.</p></section>
          <section><h2 className="text-lg font-bold text-carbon">7. Responsável e contato</h2><p className="mt-2">Responsável pelo tratamento: Alisson Gois, estudante de Engenharia Civil da UNESP, responsável pelo projeto ObraSearch, atualmente em fase de desenvolvimento e validação (protótipo), ainda sem CNPJ. Cidade/UF: Ilha Solteira/SP. Canal para solicitações de privacidade: contato.obrasearch@gmail.com.</p></section>
        </div>
      </main>
    </>
  );
}
