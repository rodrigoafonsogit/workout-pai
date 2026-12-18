import SobreProjeto from "./SobreProjeto";

/** Painel fixo à esquerda em ecrãs grandes. No telemóvel não aparece. */
export default function PainelProjeto() {
  return (
    <aside className="painel-projeto fixed inset-y-0 left-0 hidden w-1/2 overflow-y-auto lg:flex">
      <div className="m-auto w-full max-w-[34rem] px-12 py-16">
        <SobreProjeto variante="painel" />
        <p className="mt-12 text-[13px] text-white/45">
          A app à direita é a versão real, a mesma que está instalada no telemóvel. Experimenta: os dados ficam só
          neste browser.
        </p>
      </div>
    </aside>
  );
}
