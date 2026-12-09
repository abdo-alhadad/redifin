import { TiLocationArrow } from "react-icons/ti";

const points = [
  { n: "01", title: "Shaping Redifin Collectively", body: "Redifin is built in the open. Every world, quest and reward is shaped with the players who live in it, and the community votes on what ships next." },
  { n: "02", title: "Unlocking Economic Opportunity", body: "Play becomes work you own. Earn from quests, trade what you find, and carry your progress and your loot across every world in the layer." },
  { n: "03", title: "Sharing Value Accrued", body: "The value created inside the play economy flows back to the players who created it, through the vault and the worlds they built together." },
];

const Dots = () => (
  <div className="grid grid-cols-3 gap-3" aria-hidden="true">
    {Array.from({ length: 9 }).map((_, i) => (
      <span key={i} className="size-4 rotate-45 bg-black/80 md:size-6" />
    ))}
  </div>
);

const Vault = () => (
  <section id="vault" className="relative w-screen overflow-hidden bg-[#e2f06b] py-24 text-black">
    <div className="px-5 sm:px-10">
      <h1 className="special-font font-zentry text-5xl font-black uppercase leading-[0.85] sm:text-7xl md:text-8xl">
        The universe <br /> powered by <b>Redifin</b>
      </h1>
      <div className="mt-8 flex w-fit items-center gap-2 rounded-full bg-black px-4 py-2 text-xs uppercase tracking-widest text-[#e2f06b]">
        <TiLocationArrow />
        <span>Enter vault</span>
      </div>
      <div className="mt-16 grid gap-10 md:grid-cols-2">
        <ul className="flex flex-col">
          {points.map((p) => (
            <li key={p.n} className="border-t border-black/20 py-6 first:border-t-0">
              <div className="flex items-baseline gap-4">
                <span className="font-general text-xs">{p.n}</span>
                <div>
                  <h3 className="font-circular-web text-lg font-medium md:text-xl">{p.title}</h3>
                  <p className="mt-2 max-w-md text-sm text-black/70">{p.body}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div className="flex items-end justify-end"><Dots /></div>
      </div>
    </div>
  </section>
);

export default Vault;
