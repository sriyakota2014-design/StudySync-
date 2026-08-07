import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Coins, Lock, ShoppingBag, Sparkles } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Confetti } from "@/components/Confetti";
import { Mochi } from "@/components/Mochi";
import { shopItems } from "@/lib/shop";
import { buyItem, toggleEquip, useStudent } from "@/lib/student-store";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Mochi Shop — StudySync" },
      { name: "description", content: "Spend the coins you earn from homework, lessons, and mini games on hats, accessories, and outfits for Mochi." },
      { property: "og:title", content: "Mochi Shop — StudySync" },
      { property: "og:description", content: "Dress up Mochi with coins earned from studying." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  const { coins, inventory, equipped } = useStudent();
  const [confetti, setConfetti] = useState(0);
  const [message, setMessage] = useState("");

  const buy = (id: string, price: number, name: string) => {
    if (buyItem(id, price)) {
      setConfetti((c) => c + 1);
      setMessage(`${name} unlocked and equipped!`);
    } else {
      setMessage(`You need ${price - coins} more coins for the ${name}.`);
    }
  };

  return (
    <AppShell title="Mochi Shop" subtitle="Earn coins by studying, then dress up your bunny">
      <Confetti trigger={confetti} />

      <div className="grid gap-5 lg:grid-cols-[300px_1fr]">
        <section className="rounded-4xl bg-primary-soft/70 p-6 text-center">
          <Mochi className="mx-auto h-44 w-44 text-primary" items={equipped} floating />
          <p className="mt-3 inline-flex items-center gap-1.5 rounded-2xl bg-background/70 px-3 py-2 text-sm font-bold text-warning-foreground">
            <Coins size={15} aria-hidden /> {coins} coins
          </p>
          <p className="mt-3 text-xs font-semibold text-primary">
            Tap an owned item to put it on or take it off.
          </p>
        </section>

        <div>
          {message && (
            <p className="mb-4 rounded-3xl bg-card/80 p-4 text-xs font-bold text-primary">{message}</p>
          )}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {shopItems.map((item) => {
              const owned = inventory.includes(item.id);
              const on = equipped.includes(item.id);
              return (
                <article key={item.id} className="card-lift rounded-3xl glass p-5">
                  <div className="flex items-start justify-between">
                    <span className="rounded-2xl bg-card/80 p-2 text-primary">
                      {owned ? <Sparkles size={16} aria-hidden /> : <ShoppingBag size={16} aria-hidden />}
                    </span>
                    <span className="rounded-xl bg-muted px-2 py-1 text-[10px] font-bold text-muted-foreground">
                      {item.kind}
                    </span>
                  </div>
                  <h2 className="mt-3 font-display text-base font-bold">{item.name}</h2>
                  <p className="mt-1 text-xs text-muted-foreground">{item.blurb}</p>

                  {owned ? (
                    <button
                      onClick={() => toggleEquip(item.id)}
                      className={`mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-bold ${
                        on ? "bg-success/70 text-success-foreground" : "bg-card/80"
                      }`}
                    >
                      <Check size={13} aria-hidden /> {on ? "Equipped" : "Wear it"}
                    </button>
                  ) : (
                    <button
                      onClick={() => buy(item.id, item.price, item.name)}
                      disabled={coins < item.price}
                      className="btn-glow mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl gradient-primary px-4 py-2.5 text-xs font-bold text-primary-foreground disabled:opacity-50"
                    >
                      {coins < item.price ? <Lock size={13} aria-hidden /> : <Coins size={13} aria-hidden />}
                      {item.price} coins
                    </button>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
