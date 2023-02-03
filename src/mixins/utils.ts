import {customRef, Ref} from "vue";

export const changeWebsiteTitle = () => {
    document.title = languageLocalStorage().value === "en" ? "Peter Murin" : "Peter Murín";
};

export const languageLocalStorage = (): Ref<string> => {
    return customRef((track, trigger) => ({
        get: () => {
            track();

            return localStorage.getItem("lang") ?? "en";
        },
        set: (lang: string) => {
            localStorage.setItem("lang", lang);
            trigger();
        },
    }));
};
