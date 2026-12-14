import { Icon } from "@/components/ui/icon";
import { profile } from "@/data/profile";
import { closeWindow } from "@/lib/actions";

export const AboutSite = () => (
  <div className="flex min-h-0 flex-1 flex-col">
    <header className="flex flex-none items-center gap-3 border-b-2 border-[#f0a040] bg-[#2c66d8] px-4 py-3 text-white">
      <Icon src="/icons/logo.svg" size={48} />
      <div>
        <h3 className="text-[20px] font-bold">{profile.system.name}</h3>
        <p>
          {profile.system.edition}, versão {profile.system.version}
        </p>
      </div>
    </header>
    <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4 leading-relaxed">
      <p>Um portfólio em forma de área de trabalho, inspirado nos computadores do início dos anos 2000.</p>
      <p>Feito com Next.js, React, TypeScript, Tailwind CSS, XP.css, Zustand, React Rnd e Framer Motion.</p>
      <p>
        Papéis de parede, ícones e logotipo são originais. Os ícones das tecnologias vêm do Simple Icons (CC0), e as marcas pertencem aos
        seus donos.
      </p>
      <p>Projeto pessoal, sem vínculo com fabricantes de sistemas operacionais.</p>
    </div>
    <div className="flex justify-end p-3">
      <button type="button" className="xp-button" onClick={() => closeWindow("about-site")}>
        OK
      </button>
    </div>
  </div>
);
