import { appName } from "./constants.mjs";
import { initApp } from "./core.mjs";
import * as Utils from "./utils.mjs";

initApp();
Utils.logmessage(`Starting ${appName}`);


const button = document.getElementById("loadFeatureBtn");
button.addEventListener("click", async() => {
    try {
        const module = await import("./advanced_feature.mjs");
        module.runAdvancedFeature();
    } catch (error) {
        console.error("Failed to load feature", error);
    }
 });

const lazySection = document.getElementById("lazySection");

const observed = new IntersectionObserver(async (entries) => {
    const entry = entries[0];

    if (entry.isIntersecting) {
        try {
            const module = await import ("./lazy_component.mjs");
            module.loadLazyComponent();
            observed.disconnect();
        } catch (error) {
            console.error("Failed to load Lazy component", error);
        }
    }
});

ResizeObserver.observe(lazySection);