import { definePluginApp } from "@get-bb/plugin-sdk/app";

export default definePluginApp((app) => {
  app.contentScripts.register({
    id: "status-dots",
    mount() {
      const root = document.documentElement;
      const observers = new WeakMap<HTMLElement, MutationObserver>();

      function clear(label: HTMLElement) {
        observers.get(label)?.disconnect();
        observers.delete(label);
        delete label.dataset.compactDots;
      }

      function onStart(event: AnimationEvent) {
        if (event.animationName !== "compact-label-ready") return;
        const label = event.target;
        if (!(label instanceof HTMLElement) || observers.has(label)) return;

        // React can reuse the same span for several successive tool statuses.
        // Observe only that label, never the timeline or the rest of the page.
        const update = () => {
          if (!label.matches(".bb-motion-shine") || label.childElementCount) {
            clear(label);
            return;
          }
          const text = label.textContent?.trimEnd();
          label.dataset.compactDots = !text
            ? "empty"
            : /(?:\.\.\.|…)$/.test(text) ? "existing" : "append";
        };

        const observer = new MutationObserver(update);
        observers.set(label, observer);
        observer.observe(label, {
          childList: true,
          characterData: true,
          subtree: true,
          attributeFilter: ["class"],
        });
        update();
      }

      document.addEventListener("animationstart", onStart);
      root.dataset.compactRail = "";
      return () => {
        document.removeEventListener("animationstart", onStart);
        delete root.dataset.compactRail;
        document.querySelectorAll<HTMLElement>("[data-compact-dots]").forEach(clear);
      };
    },
  });
});
