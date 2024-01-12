import {customRef, Ref} from "vue";
import {useI18n} from "vue-i18n";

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

export const innerHtml = (text: string): string => {
    const {locale} = useI18n({useScope: "global"});

    const englishText = text
        .replace(
            "%cert-link-udacity%",
            "<a class='no-underline' target='_blank' href='https://www.udacity.com/'><span class='font-bold text-dark-white-color underline'>UDACITY</span></a>"
        )
        .replace(
            "%cert-link-vita%",
            "<a class='no-underline' target='_blank' href='https://www.vita.sk/'><span class='font-bold text-dark-white-color underline'>VIRTUAL IT ACADEMY</span></a>"
        )
        .replace(
            "%cert-link-net-acad%",
            "<a class='no-underline' target='_blank' href='https://www.netacad.com/'><span class='font-bold text-dark-white-color underline'>NETWORKING ACADEMY</span></a>"
        )
        .replace(
            "%scorabble%",
            "<a class='no-underline' target='_blank' href='https://apps.apple.com/us/app/scorable-app/id1014504737'><span class='text-sm sm:text-sm md:text-base lg:text-lg xl:text-xl text-white-dark-color underline'>application created to count the scores of the world-famous game</span></a>"
        )
        .replace(
            "%game-link%",
            "<a class='no-underline' target='_blank' href='https://github.com/molor3k/tinysorter'><span class='text-sm sm:text-sm md:text-base lg:text-lg xl:text-xl text-white-dark-color underline'>here</span></a>"
        )
        .replace(
            "%video-link%",
            "<a class='no-underline' target='_blank' href='https://www.youtube.com/watch?v=EgkiYe3K0yc&list=PL06DymuLTcBHxPuqUZywxdqMwsy0tFuGU&ab_channel=PeterMur%C3%ADn'><span class='text-sm sm:text-sm md:text-base lg:text-lg xl:text-xl text-white-dark-color underline'>here</span></a>"
        )
        .replace(
            "%app-link%",
            "<a class='no-underline' target='_blank' href='https://m.ekolky.gov.sk/Login.aspx'><span class='text-sm sm:text-sm md:text-base lg:text-lg xl:text-xl text-white-dark-color underline'>here</span></a>"
        )
        .replace(
            "%ga%",
            "<a class='no-underline' target='_blank' href='https://github.com/petomuro/Snake-GA'><span class='text-sm sm:text-sm md:text-base lg:text-lg xl:text-xl text-dark-white-color underline'>Genetic algorithm (GA)</span></a>"
        )
        .replace(
            "%rl%",
            "<a class='no-underline' target='_blank' href='https://github.com/petomuro/Snake-RL'><span class='text-sm sm:text-sm md:text-base lg:text-lg xl:text-xl text-dark-white-color underline'>Reinforcement learning (RL)</span></a>"
        )
        .replace(
            "%sl%",
            "<a class='no-underline' target='_blank' href='https://github.com/petomuro/Snake-SL'><span class='text-sm sm:text-sm md:text-base lg:text-lg xl:text-xl text-dark-white-color underline'>Supervised learning (SL)</span></a>"
        )
        .replace(
            "%doxxbet-casino%",
            "<a class='no-underline' target='_blank' href='https://apps.apple.com/sk/app/doxxbet-kas%C3%ADno-online/id1522293601'><span class='text-sm sm:text-sm md:text-base lg:text-lg xl:text-xl text-white-dark-color underline'>DOXXbet casino</span></a>"
        )
        .replace(
            "%doxxbet-betting%",
            "<a class='no-underline' target='_blank' href='https://apps.apple.com/sk/app/doxxbet/id1230126129'><span class='text-sm sm:text-sm md:text-base lg:text-lg xl:text-xl text-dark-white-color underline'>DOXXbet betting</span></a>"
        );
    const slovakText = text
        .replace(
            "%cert-link-udacity%",
            "<a class='no-underline' target='_blank' href='https://www.udacity.com/'><span class='font-bold text-dark-white-color underline'>UDACITY</span></a>"
        )
        .replace(
            "%cert-link-vita%",
            "<a class='no-underline' target='_blank' href='https://www.vita.sk/'><span class='font-bold text-dark-white-color underline'>VIRTUAL IT ACADEMY</span></a>"
        )
        .replace(
            "%cert-link-net-acad%",
            "<a class='no-underline' target='_blank' href='https://www.netacad.com/'><span class='font-bold text-dark-white-color underline'>NETWORKING ACADEMY</span></a>"
        )
        .replace(
            "%scorabble%",
            "<a class='no-underline' target='_blank' href='https://apps.apple.com/us/app/scorable-app/id1014504737'><span class='text-sm sm:text-sm md:text-base lg:text-lg xl:text-xl text-white-dark-color underline'>aplikácia vytvorená na počítanie skóre svetoznámej hry</span></a>"
        )
        .replace(
            "%game-link%",
            "<a class='no-underline' target='_blank' href='https://github.com/molor3k/tinysorter'><span class='text-sm sm:text-sm md:text-base lg:text-lg xl:text-xl text-white-dark-color underline'>tu</span></a>"
        )
        .replace(
            "%video-link%",
            "<a class='no-underline' target='_blank' href='https://www.youtube.com/watch?v=EgkiYe3K0yc&list=PL06DymuLTcBHxPuqUZywxdqMwsy0tFuGU&ab_channel=PeterMur%C3%ADn'><span class='text-sm sm:text-sm md:text-base lg:text-lg xl:text-xl text-white-dark-color underline'>tu</span></a>"
        )
        .replace(
            "%app-link%",
            "<a class='no-underline' target='_blank' href='https://m.ekolky.gov.sk/Login.aspx'><span class='text-sm sm:text-sm md:text-base lg:text-lg xl:text-xl text-white-dark-color underline'>tu</span></a>"
        )
        .replace(
            "%ga%",
            "<a class='no-underline' target='_blank' href='https://github.com/petomuro/Snake-GA'><span class='text-sm sm:text-sm md:text-base lg:text-lg xl:text-xl text-dark-white-color underline'>Genetický algoritmus (GA)</span></a>"
        )
        .replace(
            "%rl%",
            "<a class='no-underline' target='_blank' href='https://github.com/petomuro/Snake-RL'><span class='text-sm sm:text-sm md:text-base lg:text-lg xl:text-xl text-dark-white-color underline'>Učenie posilňovaním (RL)</span></a>"
        )
        .replace(
            "%sl%",
            "<a class='no-underline' target='_blank' href='https://github.com/petomuro/Snake-SL'><span class='text-sm sm:text-sm md:text-base lg:text-lg xl:text-xl text-dark-white-color underline'>Učenie s učiteľom (SL)</span></a>"
        )
        .replace(
            "%doxxbet-casino%",
            "<a class='no-underline' target='_blank' href='https://apps.apple.com/sk/app/doxxbet-kas%C3%ADno-online/id1522293601'><span class='text-sm sm:text-sm md:text-base lg:text-lg xl:text-xl text-white-dark-color underline'>DOXXbet kasíno</span></a>"
        )
        .replace(
            "%doxxbet-betting%",
            "<a class='no-underline' target='_blank' href='https://apps.apple.com/sk/app/doxxbet/id1230126129'><span class='text-sm sm:text-sm md:text-base lg:text-lg xl:text-xl text-dark-white-color underline'>DOXXbet tipovanie</span></a>"
        );

    return locale.value === "en" ? englishText : slovakText;
};

export const scrollTop = (): void => {
    window.scrollTo(0,0);
};