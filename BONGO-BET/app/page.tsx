import Link from "next/link";

const features = [
  {
    title: "Betting Codes",
    description: "Pata betting codes kutoka kwa tipsters wetu."
  },
  {
    title: "Odds",
    description: "Angalia odds za kila code kabla ya kujiunga."
  },
  {
    title: "Premium Tips",
    description: "Fungua tips maalumu kwa kutumia subscription."
  }
];

export default function HomePage() {
  return (
    <>
      <section className="container py-20 text-center">
        <div className="mb-5 inline-block rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-sm gold">
          Karibu kwenye BONGO BET
        </div>

        <h1 className="mx-auto max-w-3xl text-4xl font-black leading-tight md:text-6xl">
          Pata <span className="gold">Betting Codes</span>
          <br />
          na Premium Odds
        </h1>

        <p className="muted mx-auto mt-6 max-w-xl leading-7">
          Jiunge na BONGO BET kupata betting codes na odds kutoka
          kwa tipsters wetu. Chagua kifurushi kinachokufaa.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/packages" className="primary-button">
            Angalia Packages
          </Link>

          <Link
            href="/register"
            className="rounded-xl border border-slate-600 px-5 py-3 font-bold"
          >
            Fungua Akaunti
          </Link>
        </div>
      </section>

      <section className="container grid gap-5 pb-12 md:grid-cols-3">
        {features.map((feature) => (
          <article key={feature.title} className="surface p-6">
            <div className="mb-4 text-2xl gold">✦</div>
            <h2 className="text-xl font-bold">{feature.title}</h2>
            <p className="muted mt-3 leading-6">
              {feature.description}
            </p>
          </article>
        ))}
      </section>

      <section className="container pb-16">
        <div className="surface p-8 text-center">
          <h2 className="text-2xl font-black">
            Jiunge na BONGO BET
          </h2>
          <p className="muted mt-3">
            Chagua kifurushi chako na uanze kutumia huduma.
          </p>
          <Link href="/packages" className="primary-button mt-6">
            Chagua Kifurushi
          </Link>
        </div>
      </section>
    </>
  );
}