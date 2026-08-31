import katex from "katex";
import "katex/dist/katex.min.css";
import { spectraLogoMath } from "@/lib/spectraLogo";

interface Props {
  className?: string;
}

export function SpectraLogo({ className }: Props) {
  return (
    <div
      className={
        className ??
        "text-[13px] text-ink [&_.katex-display>.katex]:text-left [&_.katex-display]:my-0 [&_.katex-display]:text-left"
      }
      dangerouslySetInnerHTML={{
        __html: katex.renderToString(spectraLogoMath, {
          throwOnError: false,
          displayMode: true,
        }),
      }}
    />
  );
}
