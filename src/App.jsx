import { CheckCircle2 } from "lucide-react";

import SignupForm from "./components/SignupForm";
import { brand } from "./data/signupFormData";

function App() {
  return (
    <div className="flex min-h-svh flex-col lg:flex-row">
      {/* Brand panel */}
      <aside className="ledger-rule relative flex flex-col justify-between gap-8 bg-ink-soft px-8 py-10 text-paper dark:bg-dark-panel lg:w-[42%] lg:px-14 lg:py-16">
        <div className="flex flex-col gap-6">
          <span className="text-sm font-medium tracking-wide text-brass dark:text-dark-brass">
            {brand.productName}
          </span>
          <h1 className="max-w-sm text-3xl font-semibold leading-tight lg:text-4xl">
            {brand.headline}
          </h1>
          <p className="max-w-sm text-[15px] leading-relaxed text-paper/70">
            {brand.intro}
          </p>
        </div>

        <ul className="hidden flex-col gap-4 lg:flex">
          {brand.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-[15px] text-paper/85">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brass dark:text-dark-brass" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <p className="hidden text-sm text-paper/60 lg:block">
          {brand.footnote}{" "}
          <a href="#" className="font-medium text-brass underline-offset-4 hover:underline dark:text-dark-brass">
            {brand.footnoteLinkLabel}
          </a>
        </p>
      </aside>

      {/* Form panel */}
      <main className="flex flex-1 justify-center bg-paper px-5 py-10 dark:bg-dark-bg sm:px-8 lg:px-14 lg:py-16">
        <div className="w-full max-w-xl">
          <SignupForm />
          <p className="mt-6 text-center text-sm text-slate dark:text-dark-slate lg:hidden">
            {brand.footnote}{" "}
            <a href="#" className="font-medium text-brass-dark dark:text-dark-brass">
              {brand.footnoteLinkLabel}
            </a>
          </p>
        </div>
      </main>
    </div>
  );
}

export default App;
