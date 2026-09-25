import { LogoSafeTag } from "./ui/icons/LogoSafeTag";
import { Silhouettes } from "./ui/icons/Silhouettes";

export default function Header() {
  return (
    <header className="flex w-full justify-center items-end">
      <div className="flex items-end h-32 lg:h-48">
        
        {/* Silhouettes : cachées par défaut, affichées uniquement sur lg */}
        <div className="hidden lg:block w-72 flex-shrink-0">
          <Silhouettes className="w-full h-auto" />
        </div>

        {/* Logo : Largeur adaptée au mobile, marge négative uniquement sur lg */}
        <div className="w-64 sm:w-80 lg:w-[600px] lg:-ml-28 mb-8">
          <LogoSafeTag className="w-full h-auto" />
        </div>

      </div>
    </header>
  );
}
