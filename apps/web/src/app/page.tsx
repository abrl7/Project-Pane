import { buttonStyles } from "@pane/ui/button";
import { brand } from "@/config/brand";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center gap-6 px-6">
      <p className="text-sm font-semibold tracking-wide text-brand-600 uppercase">{brand.region}</p>
      <h1 className="text-4xl font-bold text-brand-900 sm:text-5xl">{brand.name}</h1>
      <p className="text-lg text-slate-700">{brand.tagline}</p>
      <div className="flex flex-wrap gap-3">
        {/* Navigation → a link styled as a button, not a <button> (see buttonStyles). */}
        <a href="tel:+14165550100" className={buttonStyles({ size: "lg" })}>
          Call for a free quote
        </a>
        <a
          href={`mailto:${brand.contact.email}`}
          className={buttonStyles({ variant: "secondary", size: "lg" })}
        >
          Email us
        </a>
      </div>
      <p className="text-slate-600">
        Call{" "}
        <a className="font-medium text-brand-700 underline" href="tel:+14165550100">
          {brand.contact.phone}
        </a>{" "}
        or email{" "}
        <a className="font-medium text-brand-700 underline" href={`mailto:${brand.contact.email}`}>
          {brand.contact.email}
        </a>
        .
      </p>
    </main>
  );
}
