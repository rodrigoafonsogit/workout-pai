import type { Metadata } from "next";
import Link from "next/link";
import SobreProjeto from "@/components/SobreProjeto";
import { Voltar } from "@/components/Icones";

export const metadata: Metadata = { title: "Sobre o projeto" };

export default function Sobre() {
  return (
    <main className="mx-auto max-w-xl px-4 pb-16 pt-[max(1rem,env(safe-area-inset-top))]">
      <Link
        href="/"
        className="-ml-2 flex h-12 w-fit items-center pr-3 text-[18px] font-semibold text-green-text active:opacity-50"
      >
        <Voltar className="h-7 w-7" />
        Início
      </Link>
      <div className="mt-4">
        <SobreProjeto variante="pagina" />
      </div>
    </main>
  );
}
