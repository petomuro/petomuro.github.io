import App from "./App.vue";
import en from "./locales/en.json";
import sk from "./locales/sk.json";
import router from "./router/index";
import PrimeVue from "primevue/config";
import {createApp} from "vue";
import {createI18n} from "vue-i18n";

import ScrollTop from "primevue/scrolltop";
import TheButton from "primevue/button";
import TheCarousel from "primevue/carousel";
import TheCheckbox from "primevue/checkbox";
import TheDialog from "primevue/dialog";
import TheDropdown from "primevue/dropdown";
import TheImage from "primevue/image";
import TheInputText from "primevue/inputtext";
import TheMenubar from "primevue/menubar";
import TheTextarea from "primevue/textarea";

import "./assets/style.css";
import "aos/dist/aos.css";
import "primeflex/primeflex.css";
import "primeicons/primeicons.css";
import "primevue/resources/primevue.min.css";
import "primevue/resources/themes/viva-dark/theme.css";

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

app.use(router);
app.use(PrimeVue);
app.use(i18n);
app.component("ScrollTop", ScrollTop);
app.component("TheButton", TheButton);
app.component("TheCarousel", TheCarousel);
app.component("TheCheckbox", TheCheckbox);
app.component("TheDialog", TheDialog);
app.component("TheDropdown", TheDropdown);
app.component("TheImage", TheImage);
app.component("TheInputText", TheInputText);
app.component("TheMenubar", TheMenubar);
app.component("TheTextarea", TheTextarea);
app.mount("#app");
