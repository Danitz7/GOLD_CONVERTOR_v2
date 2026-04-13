import { cn } from "@/lib/utils";
interface props {
  header: string;

  body: string;
  maintext: string;
}

export default function ShowBox({ header, body, maintext }: props) {
  return (
    <>
      <div
        className="showbox rounded-lg  px-3 py-5 flex flex-col
         h-full w-1/2 items-center border-3 justify-around  backdrop-blur-xl border-bright-gold/60 bg-white/50  shadow-lg shadow-dark-gold/50 "
      >
        <header className=" flex flex-col items-center ">
          <h2 className="capitalize font-heading text-lg font-semibold ">
            {header}
          </h2>
          <h3 className="capitalize font-heading text-lg font-semibold ">
            {body}
          </h3>
        </header>
        <main
          className={cn(
            "font-bold text-bright-gold text-shadow-2xs text-shadow-dark-gold font-heading mb-5",
            maintext.toString().length > 10
              ? "text-xl"
              : maintext.toString().length > 8
                ? "text-2xl"
                : maintext.toString().length > 6
                  ? "text-3xl"
                  : "text-5xl",
          )}
        >
          {maintext}
        </main>
      </div>
    </>
  );
}
