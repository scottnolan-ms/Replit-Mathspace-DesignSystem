import { Button as ShadcnButton } from "@/components/ui/button";

export const Button = (): JSX.Element => {
  const icons = [
    { alt: "Add", src: "/figmaAssets/add.svg" },
    { alt: "Arrows east", src: "/figmaAssets/arrows-east.svg" },
  ];

  return (
    <ShadcnButton
      type="button"
      className="h-auto inline-flex items-center gap-0 rounded-[1000px] bg-[#5d51ae] px-2.5 py-2 text-white shadow-none hover:bg-[#5d51ae]/90"
    >
      <img className="h-6 w-6 shrink-0" alt={icons[0].alt} src={icons[0].src} />
      <span className="inline-flex items-center justify-center px-1.5 py-1 [font-family:'Proxima_Nova-Medium',Helvetica] text-base font-medium leading-4 tracking-[0] whitespace-nowrap text-white">
        Label
      </span>
      <img className="h-6 w-6 shrink-0" alt={icons[1].alt} src={icons[1].src} />
    </ShadcnButton>
  );
};
