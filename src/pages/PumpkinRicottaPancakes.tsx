import { useState } from "react";
import pumpkinRicottaPancakesImg from "@/assets/recipe-pumpkin-ricotta-pancakes.webp";
import babybitesAppShowcaseImg from "@/assets/babybites-app-showcase.jpg";

import {
  Check,
  Clock,
  Sparkles,
  ShieldCheck,
  Flame,
  Snowflake,
  Users,
  ChefHat,
  Share2,
  Bookmark,
  Timer,
  HeartHandshake,
  Brain,
  Bone,
  Eye,
  ArrowRight,
  ChevronDown,
  Utensils,
} from "lucide-react";

const BABYBITES_JOIN_URL = "https://join.babybites.space/";

interface Step {
  title: string;
  time?: string;
  body: string;
  tip?: string;
}

const steps: Step[] = [
  {
    title: "Whisk Pumpkin, Ricotta & Eggs Until Silky",
    time: "2 min",
    body: "In a medium mixing bowl, whisk together 1/2 cup pure unsweetened pumpkin puree, 1/2 cup whole milk ricotta cheese, and 2 large pasture-raised eggs until smooth, creamy, and uniform in color.",
    tip: "Room-temperature eggs and ricotta blend together effortlessly, giving the batter a light, mousse-like base with no dense curds.",
  },
  {
    title: "Fold in Oat Flour, Baking Powder & Warm Spices",
    time: "2 min",
    body: "Add 1/2 cup oat flour (or finely ground rolled oats), 1 tsp aluminum-free baking powder, and 1/4 tsp ground Ceylon cinnamon (plus a tiny pinch of nutmeg, if desired). Stir gently with a spatula just until no dry flour streaks remain.",
    tip: "Avoid overmixing the batter: a light hand keeps these mini pancakes pillowy, tender, and easy for toothless gums to mash.",
  },
  {
    title: "Rest Batter & Warm a Non-Stick Skillet",
    time: "2 min",
    body: "Let the batter rest for 2 minutes while the oat flour hydrates and thickens slightly. Warm a non-stick skillet or griddle over medium-low heat and lightly coat with unsalted butter or extra virgin olive oil.",
    tip: "Low-and-steady heat is the secret to golden pumpkin pancakes that cook all the way through without browning too fast or forming tough edges.",
  },
  {
    title: "Spoon Mini Pancakes & Cook Gently Until Golden",
    time: "6 min",
    body: "Drop 1.5 to 2 tablespoons of batter per pancake onto the warm skillet, gently spreading each into a 2.5 to 3 inch round. Cook for 2 to 3 minutes until tiny bubbles appear and the undersides turn soft golden. Flip carefully and cook 2 minutes more until puffed and set.",
    tip: "Making silver-dollar-sized pancakes keeps them super easy for little hands to grasp and quick to cook evenly in the center.",
  },
  {
    title: "Cool to Lukewarm & Serve Baby's Portion",
    time: "3 min",
    body: "Transfer the warm pancakes to a plate and let cool for 3 to 4 minutes until comfortably lukewarm to the touch. Serve whole mini rounds for palmar grasp practice at 6+ months, or slice into soft strips or bite-sized pieces based on your baby's stage.",
    tip: "Serve alongside a dollop of plain whole-milk Greek yogurt or mashed berries for extra hydration and gentle flavors.",
  },
];

const baseIngredients = [
  {
    amount: 0.5,
    unit: "cup",
    item: "pure unsweetened pumpkin puree (not pumpkin pie filling, rich in Vitamin A)",
  },
  {
    amount: 0.5,
    unit: "cup",
    item: "whole milk ricotta cheese (creamy calcium, mild flavor & soft moisture)",
  },
  {
    amount: 2,
    unit: "large",
    item: "pasture-raised eggs (complete protein, brain choline & fluffy lift)",
  },
  {
    amount: 0.5,
    unit: "cup",
    item: "oat flour (or whole wheat flour, gentle fiber for tiny tummies)",
  },
  {
    amount: 1,
    unit: "tsp",
    item: "aluminum-free baking powder (creates a light, pillowy crumb)",
  },
  {
    amount: 0.25,
    unit: "tsp",
    item: "ground Ceylon cinnamon + tiny pinch of nutmeg (zero added sugar)",
  },
  {
    amount: 1,
    unit: "tbsp",
    item: "unsalted grass-fed butter or extra virgin olive oil (for pan cooking)",
  },
];

const PumpkinRicottaPancakes = () => {
  const [multiplier, setMultiplier] = useState<1 | 2>(1);
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const [saved, setSaved] = useState(false);

  const toggleCheck = (idx: number) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Pumpkin & Ricotta Pancakes (6+ Months)",
          text: "Check out these soft, naturally sweet Pumpkin & Ricotta Pancakes: zero added sugar or salt, ideal for babies 6+ months!",
          url: window.location.href,
        });
      } catch {
        // user canceled share
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Recipe link copied to clipboard!");
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2D312E] antialiased pb-12">
      {/* Top Banner Navigation */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-amber-100/80 px-4 py-2.5 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-white shadow-xs">
            <ChefHat className="w-4 h-4" />
          </div>
          <div>
            <span className="font-black text-xs tracking-tight text-amber-950 block leading-tight">
              BabyBites
            </span>
            <span className="text-[9.5px] text-muted-foreground block -mt-0.5">
              Pediatrician Guided
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setSaved(!saved)}
            className={`p-1.5 rounded-full text-xs font-semibold flex items-center gap-1 transition-all ${
              saved
                ? "bg-amber-100 text-amber-700"
                : "bg-gray-100 hover:bg-gray-200 text-gray-600"
            }`}
            title="Save recipe"
          >
            <Bookmark className={`w-3.5 h-3.5 ${saved ? "fill-amber-600" : ""}`} />
          </button>
          <button
            onClick={handleShare}
            className="p-1.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 text-xs font-semibold flex items-center gap-1 transition-all"
            title="Share recipe"
          >
            <Share2 className="w-3.5 h-3.5" />
          </button>
          <a
            href="#babybites-app"
            className="bg-[#244032] hover:bg-[#1a3025] text-white text-[10.5px] font-bold px-3 py-1.5 rounded-full shadow-xs flex items-center gap-1 transition-all"
          >
            <Sparkles className="w-3 h-3" />
            <span>BabyBites App</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative max-w-2xl mx-auto">
        <div className="relative overflow-hidden sm:rounded-b-3xl shadow-sm">
          <img
            src={pumpkinRicottaPancakesImg}
            alt="Stack of golden mini pumpkin and ricotta pancakes on a cream plate with one soft round pancake held gently above"
            width={820}
            height={1024}
            className="w-full h-[350px] sm:h-[440px] object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FDFBF7] via-transparent to-black/20" />

          {/* Floating Badges */}
          <div className="absolute top-3 left-4 right-4 flex justify-between items-center">
            <span className="bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider text-amber-950 shadow-sm border border-amber-100 flex items-center gap-1">
              <Utensils className="w-3 h-3 text-amber-600" />
              Soft First Finger Food
            </span>
            <span className="bg-[#244032] text-white px-3.5 py-1 rounded-full text-[10.5px] font-extrabold uppercase tracking-wider shadow-sm flex items-center gap-1">
              <Clock className="w-3 h-3" />
              6+ Months
            </span>
          </div>

          <div className="absolute bottom-2 left-4 right-4 flex items-center gap-2 flex-wrap">
            <span className="bg-amber-800/85 backdrop-blur-md text-white text-[9.5px] font-semibold px-2.5 py-0.5 rounded-md">
              Pillowy &amp; Melt-in-Mouth
            </span>
            <span className="bg-[#244032]/90 backdrop-blur-md text-white text-[9.5px] font-semibold px-2.5 py-0.5 rounded-md">
              Easy 6m+ BLW Grip
            </span>
            <span className="bg-stone-900/75 backdrop-blur-md text-white text-[9.5px] font-semibold px-2.5 py-0.5 rounded-md">
              Zero Added Sugar or Salt
            </span>
          </div>
        </div>

        {/* Title & Quick Stats Card */}
        <div className="px-4 pt-3 pb-3">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-black tracking-wider uppercase text-amber-800 bg-amber-100/80 px-2.5 py-0.5 rounded-full">
              6+ Months Breakfast Favorite • One-Bowl Batter
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight leading-tight mb-1.5">
            Pumpkin &amp; Ricotta Pancakes
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 mb-4 leading-relaxed">
            Fluffy, golden, and naturally comforting mini pancakes made with real pumpkin puree,
            creamy whole-milk ricotta, pasture-raised eggs, and gentle oat flour, with zero added
            sugar or salt and a soft crumb ideal for babies 6+ months.
          </p>

          {/* Metrics Grid */}
          <div className="grid grid-cols-4 gap-2 text-center mb-3">
            {[
              { icon: Clock, label: "Prep Time", value: "5 min" },
              { icon: Flame, label: "Cook Time", value: "10 min" },
              {
                icon: Users,
                label: "Makes",
                value: multiplier === 1 ? "10 Pancakes" : "20 Pancakes",
              },
              { icon: Snowflake, label: "Freezes", value: "3 Months" },
            ].map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="bg-white rounded-xl border border-amber-200/70 py-2.5 px-1 shadow-xs hover:border-amber-300 transition-colors"
              >
                <Icon className="w-4 h-4 mx-auto text-amber-600 mb-1" />
                <p className="text-[9px] text-gray-500 font-semibold uppercase tracking-wider">
                  {label}
                </p>
                <p className="text-[11.5px] font-extrabold text-gray-900 mt-0.5">
                  {value}
                </p>
              </div>
            ))}
          </div>

          {/* Explicit Age Appropriateness Banner */}
          <div className="bg-emerald-50/80 border border-emerald-200 rounded-xl p-2.5 flex items-center gap-2.5 text-xs text-emerald-950">
            <span className="w-7 h-7 rounded-full bg-[#244032] text-white flex items-center justify-center font-black text-[10px] flex-shrink-0 shadow-2xs">
              6m+
            </span>
            <p className="leading-snug">
              <strong>Age Recommendation: 6+ Months &amp; Up.</strong> Ideal for babies showing
              readiness signs for solids who can sit upright with minimal support. Ricotta keeps the
              center moist and easy to mash with tender gums!
            </p>
          </div>
        </div>
      </section>

      {/* Why it works / Health Benefits */}
      <section className="px-4 py-3 max-w-2xl mx-auto">
        <div className="grid grid-cols-4 gap-2 text-center">
          {[
            {
              icon: Eye,
              label: "Vision & Immunity",
              desc: "Pumpkin Vitamin A",
              color: "text-orange-700 bg-orange-50 border-orange-200/80",
            },
            {
              icon: Bone,
              label: "Strong Bones",
              desc: "Ricotta Calcium",
              color: "text-sky-700 bg-sky-50 border-sky-200/80",
            },
            {
              icon: Brain,
              label: "Brain Growth",
              desc: "Egg Choline & Protein",
              color: "text-amber-700 bg-amber-50 border-amber-200/80",
            },
            {
              icon: HeartHandshake,
              label: "Gentle Digestion",
              desc: "Whole Oat Fiber",
              color: "text-emerald-700 bg-emerald-50 border-emerald-200/80",
            },
          ].map(({ icon: Icon, label, desc, color }) => (
            <div
              key={label}
              className={`p-2 rounded-xl border ${color} flex flex-col items-center justify-center`}
            >
              <Icon className="w-4 h-4 mb-1" />
              <p className="text-[10px] font-bold text-gray-800 leading-tight">
                {label}
              </p>
              <p className="text-[8.5px] text-gray-500 font-medium">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Ingredients Section */}
      <section className="px-4 py-4 max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-2.5">
          <div>
            <h2 className="text-base font-extrabold text-gray-900 tracking-tight">
              Ingredients
            </h2>
            <p className="text-[11px] text-muted-foreground">
              Tap items to check off as you prepare
            </p>
          </div>

          {/* Batch Multiplier Toggle */}
          <div className="flex items-center gap-1 bg-amber-100/70 p-1 rounded-lg border border-amber-200 text-xs font-bold">
            <button
              onClick={() => setMultiplier(1)}
              className={`px-2.5 py-1 rounded-md transition-all ${
                multiplier === 1
                  ? "bg-amber-600 text-white shadow-2xs"
                  : "text-amber-800 hover:text-amber-950"
              }`}
            >
              1x (10 cakes)
            </button>
            <button
              onClick={() => setMultiplier(2)}
              className={`px-2.5 py-1 rounded-md transition-all ${
                multiplier === 2
                  ? "bg-amber-600 text-white shadow-2xs"
                  : "text-amber-800 hover:text-amber-950"
              }`}
            >
              2x (Freezer Batch)
            </button>
          </div>
        </div>

        {/* Ingredients List */}
        <div className="bg-white rounded-2xl border border-amber-200/70 p-3 shadow-xs divide-y divide-gray-100">
          {baseIngredients.map((item, idx) => {
            const isChecked = checkedItems[idx] || false;
            const scaledAmount = Number((item.amount * multiplier).toFixed(2));
            return (
              <div
                key={idx}
                onClick={() => toggleCheck(idx)}
                className="py-2.5 px-1.5 flex items-start gap-3 cursor-pointer group hover:bg-amber-50/40 rounded-lg transition-colors"
              >
                <div
                  className={`w-4 h-4 mt-0.5 rounded flex items-center justify-center transition-all ${
                    isChecked
                      ? "bg-amber-600 text-white"
                      : "border border-gray-300 group-hover:border-amber-400 bg-white"
                  }`}
                >
                  {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                </div>

                <div className="flex-1 text-xs">
                  <span
                    className={`font-semibold ${
                      isChecked
                        ? "line-through text-gray-400"
                        : "text-gray-900"
                    }`}
                  >
                    {scaledAmount} {item.unit}
                  </span>{" "}
                  <span
                    className={`${
                      isChecked ? "line-through text-gray-400" : "text-gray-700"
                    }`}
                  >
                    {item.item}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Allergy & Dietary Swap Box */}
        <div className="mt-2.5 bg-amber-50 border border-amber-200 rounded-xl p-2.5 text-[11px] text-amber-900 flex items-start gap-2">
          <ShieldCheck className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <strong>Allergen Guidance &amp; Easy Swaps:</strong>
            <span className="block text-amber-800/90 mt-0.5">
              • <strong>Gluten-free:</strong> Use certified gluten-free rolled oats blended into fine
              oat flour.<br />
              • <strong>Dairy-free:</strong> Swap ricotta for thick unsweetened dairy-free almond or
              coconut yogurt and cook in extra virgin olive oil.<br />
              • <strong>Allergen note:</strong> Contains egg and cow&apos;s milk dairy (plus wheat
              if using wheat flour): introduce individually earlier in the day for early exposures.
            </span>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* STRATEGIC MID-PAGE CALLOUT CARD                                           */}
      {/* ========================================================================= */}
      <section className="px-4 py-4 max-w-2xl mx-auto">
        <a
          href="#babybites-app"
          className="block group rounded-2xl bg-[#FFF8EC] border-2 border-[#F39C12]/80 border-b-[4px] border-l-[4px] px-5 py-5 sm:px-7 sm:py-6 text-center shadow-sm hover:shadow-md transition-all"
        >
          <p className="text-[10.5px] sm:text-[11px] font-black uppercase tracking-[0.14em] text-[#9A5307] flex items-center justify-center gap-1.5 mb-1.5">
            <span>✨</span>
            <span>Special News for Moms</span>
            <span>✨</span>
          </p>

          <h3 className="text-lg sm:text-xl font-black text-[#8A4604] tracking-tight leading-snug mb-2">
            Mama, don&apos;t miss what&apos;s waiting at the end! 🧡
          </h3>

          <p className="text-xs sm:text-[13px] text-[#6E4720] leading-relaxed max-w-lg mx-auto">
            I&apos;ve created something special to make mealtimes with your little one easier! 🥑
            Keep scrolling after this recipe and{" "}
            <strong className="font-extrabold text-[#573411]">
              tap the button at the bottom
            </strong>{" "}
            to discover my baby feeding app. 👶💚
          </p>

          <span className="mt-3 inline-flex items-center gap-1 text-[10.5px] font-extrabold text-[#9A5307] bg-amber-100/80 border border-amber-300/70 rounded-full px-3 py-1 group-hover:bg-amber-200/70 transition-colors">
            <span>See what&apos;s waiting below</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </span>
        </a>
      </section>

      {/* Step by Step Section */}
      <section className="px-4 py-3 max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-base font-extrabold text-gray-900 tracking-tight">
              Step by Step Instructions
            </h2>
            <p className="text-[11px] text-muted-foreground">
              Follow these simple steps for pillowy, golden baby pancakes
            </p>
          </div>
          <span className="text-[10px] font-bold text-amber-900 bg-amber-100 px-2.5 py-0.5 rounded-full flex items-center gap-1">
            <Timer className="w-3 h-3" />
            15 min total
          </span>
        </div>

        <ol className="space-y-3">
          {steps.map((step, i) => (
            <li
              key={i}
              className="bg-white border border-amber-100 rounded-2xl p-3.5 shadow-2xs hover:border-amber-300 transition-all"
            >
              <div className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-gradient-to-br from-amber-600 to-orange-500 text-white flex items-center justify-center text-[11px] font-black flex-shrink-0 shadow-xs mt-0.5">
                  {i + 1}
                </span>

                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs sm:text-sm font-extrabold text-gray-900 leading-snug">
                      {step.title}
                    </p>
                    {step.time && (
                      <span className="text-[9.5px] font-semibold text-gray-400 bg-gray-50 px-2 py-0.5 rounded-md flex-shrink-0">
                        {step.time}
                      </span>
                    )}
                  </div>

                  <p className="text-[11.5px] text-gray-600 leading-relaxed mt-1">
                    {step.body}
                  </p>

                  {step.tip && (
                    <div className="mt-2 text-[10.5px] text-amber-950 bg-amber-50/80 border border-amber-200/70 rounded-lg p-2 flex items-start gap-1.5 leading-snug">
                      <span className="flex-shrink-0">💡</span>
                      <span>{step.tip}</span>
                    </div>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Serving by Age & Texture Stage */}
      <section className="px-4 py-4 max-w-2xl mx-auto">
        <h2 className="text-base font-extrabold text-gray-900 tracking-tight mb-1">
          Serving by Age &amp; Grip Milestones
        </h2>
        <p className="text-[11px] text-muted-foreground mb-3">
          How to safely adapt pancake size and serving style from 6 months through toddlerhood
        </p>

        <div className="space-y-2.5">
          {[
            {
              age: "6–8 mo",
              title: "Whole Mini Round or Wide Strips (Palmar Grasp)",
              badgeBg: "bg-[#244032]",
              text: "Offer a whole 2.5 to 3 inch mini pancake or slice it into two finger-width strips so baby can scoop it easily with their full palm and munch softly with their gums.",
            },
            {
              age: "9–11 mo",
              title: "Soft Bite-Sized Pieces (Pincer Grasp)",
              badgeBg: "bg-amber-600",
              text: "Tear or cut cooled pancakes into soft chickpea-sized morsels to practice thumb-and-forefinger picking, or serve strips with plain whole-milk Greek yogurt for dipping.",
            },
            {
              age: "12+ mo & Toddlers",
              title: "Mini Pancake Stack + Wholesome Toppings",
              badgeBg: "bg-orange-600",
              text: "Serve a cheerful stack of 3 to 4 mini pancakes topped with a thin smear of thinned peanut butter, smashed raspberries, or warm cinnamon applesauce.",
            },
          ].map((row) => (
            <div
              key={row.age}
              className="bg-white border border-amber-100/90 rounded-xl p-3 flex flex-col sm:flex-row sm:items-start gap-2 shadow-2xs"
            >
              <div className="flex items-center gap-2 flex-shrink-0">
                <span
                  className={`text-[10px] font-black text-white ${row.badgeBg} rounded-full px-2.5 py-0.5 tracking-wide`}
                >
                  {row.age}
                </span>
                <span className="text-xs font-bold text-gray-800 sm:hidden">
                  {row.title}
                </span>
              </div>
              <div className="flex-1">
                <p className="text-xs font-bold text-gray-800 hidden sm:block mb-0.5">
                  {row.title}
                </p>
                <p className="text-[11px] text-gray-600 leading-snug">
                  {row.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Pediatrician Squish Test & Temperature Safety Note */}
        <div className="mt-3 bg-white border border-emerald-200 rounded-xl p-3 text-[11px] text-gray-700 flex gap-2.5 shadow-2xs items-start">
          <div className="w-5 h-5 rounded-full bg-[#244032] text-white flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold">
            ✓
          </div>
          <div>
            <strong className="text-gray-900 block font-bold mb-0.5">
              6+ Months Safety Check: The Squish Test &amp; Cooling Check
            </strong>
            Before offering, press a pancake gently between your thumb and forefinger: it should
            squish cleanly with zero crisp or tough edges. Always let pancakes cool until
            comfortably lukewarm, and offer small sips of water alongside bread-like textures.
          </div>
        </div>
      </section>

      {/* Freezing & Reheating Storage Guide */}
      <section className="px-4 py-3 max-w-2xl mx-auto">
        <h2 className="text-base font-extrabold text-gray-900 tracking-tight mb-2">
          Freezing &amp; Quick Reheating
        </h2>
        <div className="bg-white rounded-2xl border border-amber-200/80 p-3.5 space-y-2.5 shadow-2xs">
          {[
            {
              title: "Fridge Storage",
              text: "Store completely cooled pancakes in an airtight container in the refrigerator for up to 3 days.",
            },
            {
              title: "Flash-Freeze for Busy Mornings",
              text: "Arrange cooled pancakes in a single layer on a parchment-lined baking sheet and freeze 1 hour until firm, then transfer to a labeled freezer bag with small squares of parchment between layers for up to 3 months.",
            },
            {
              title: "Warm Softly in 1 Minute",
              text: "Reheat frozen pancakes in a covered skillet over low heat for 1 to 2 minutes per side, or microwave with a damp paper towel over top for 20 to 30 seconds to keep them pillowy moist. Cool slightly before serving.",
            },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-2.5 text-xs">
              <Snowflake className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-gray-900">{item.title}:</strong>{" "}
                <span className="text-gray-600">{item.text}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* BABYBITES APP SHOWCASE CARD                                               */}
      {/* ========================================================================= */}
      <section id="babybites-app" className="px-4 py-8 max-w-2xl mx-auto">
        <div className="bg-white rounded-3xl border border-stone-200/90 p-4 sm:p-6 shadow-xl">
          {/* Clean App Showcase Image (no button overlaid on image) */}
          <div className="rounded-2xl overflow-hidden border border-stone-100 bg-[#FAF7F0]">
            <img
              src={babybitesAppShowcaseImg}
              alt="BabyBites: Simple, nourishing meals for every stage. Real recipes, smart meal planner, and supportive moms community."
              className="w-full h-auto block"
            />
          </div>

          {/* CTA Copy & Clickable Button Below the Image */}
          <div className="pt-5 pb-2 px-2 text-center">
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#1E352A] tracking-tight leading-snug">
              Loved this recipe?
            </h2>
            <p className="text-xs sm:text-sm text-[#4B5B52] mt-1 mb-4 max-w-md mx-auto leading-relaxed">
              Tap below to unlock 250+ baby recipes and our exclusive moms community.
            </p>

            <a
              href={BABYBITES_JOIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto sm:min-w-[340px] bg-[#244032] hover:bg-[#1a3025] text-white font-bold uppercase tracking-wider text-xs sm:text-[13px] px-7 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all transform active:scale-[0.98]"
            >
              <span>Click Here to Discover the App</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-4 py-8 text-center border-t border-amber-100/60 mt-4">
        <div className="w-8 h-8 mx-auto mb-2 rounded-full bg-amber-100 flex items-center justify-center text-amber-800">
          <ChefHat className="w-4 h-4" />
        </div>
        <p className="text-xs font-semibold text-gray-700">BabyBites</p>
        <p className="text-[11px] text-gray-400 mt-0.5 leading-relaxed">
          Nourishing tiny bodies with whole, joyful foods. 🥞🎃
        </p>
      </footer>
    </div>
  );
};

export default PumpkinRicottaPancakes;
