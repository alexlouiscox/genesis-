import { InkBox } from "@/components/ink-box";
import { site } from "@/lib/site";

export function CurrentOccupation() {
  const { occupation } = site;

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
      <InkBox className="flex flex-col gap-4 p-6 md:col-span-2 md:col-start-2 md:p-7">
        <h3 className="text-base leading-snug font-semibold md:text-lg">
          {occupation.title}
        </h3>
        <p className="text-sm tracking-wide">{occupation.line}</p>
        <p className="text-sm leading-relaxed md:text-[0.95rem]">
          {occupation.summary}
        </p>
        <ul className="list-disc space-y-3 pl-5 text-sm leading-relaxed md:text-[0.95rem]">
          {occupation.bullets.map((bullet) => (
            <li key={bullet.label}>
              <span className="font-semibold">{bullet.label}</span>{" "}
              {bullet.text}
            </li>
          ))}
        </ul>
      </InkBox>
    </div>
  );
}
