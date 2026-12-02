import { SmoothScroll } from "@/components/SmoothScroll";
import { Cursor } from "@/components/Cursor";

/** Layout da landing: rolagem inercial, cursor customizado e grain. O /cardapio não usa nada disso. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SmoothScroll>{children}</SmoothScroll>
      <Cursor />
      <div className="grain" aria-hidden="true" />
    </>
  );
}
