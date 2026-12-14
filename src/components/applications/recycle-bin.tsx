import { Icon } from "@/components/ui/icon";
import { StatusBar } from "@/components/ui/status-bar";

export const RecycleBin = () => (
  <>
    <div className="flex flex-1 flex-col items-center justify-center gap-3 bg-white p-4 text-center">
      <Icon src="/icons/recycle.svg" size={64} />
      <p>A Lixeira está vazia.</p>
    </div>
    <StatusBar items={["0 objetos"]} />
  </>
);
