import App from "./App.vue";
import en from "./locales/en.json";
import sk from "./locales/sk.json";
import PrimeVue from "primevue/config";
import { createApp } from "vue";
import { createI18n } from "vue-i18n";

import "primevue/resources/themes/saga-blue/theme.css";
import "primevue/resources/primevue.min.css";
import "primeicons/primeicons.css";

import "primeflex/primeflex.css";

import "./style.css";

const messages = {
  en: en,
  sk: sk,
};

const i18n = createI18n({
  legacy: false,
  locale: "en",
  fallbackLocale: "sk",
  messages: messages,
});

const app = createApp(App);

app.use(PrimeVue);
app.use(i18n);
app.mount("#app");
