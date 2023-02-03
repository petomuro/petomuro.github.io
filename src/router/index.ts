import {createRouter, createWebHistory} from "vue-router";

export default createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: "/",
            name: "Home",
            component: () => import("../views/HomeView.vue"),
        },
        {
            path: "/projects",
            name: "Projects",
            component: () => import("../views/ProjectsView.vue"),
        },
        {
            path: "/contact",
            name: "Contact",
            component: () => import("../views/ContactView.vue"),
        },
        {
            path: "/agreements",
            name: "Agreements",
            component: () => import("../views/AgreementsView.vue"),
        },
        {
            path: "/:catchAll(.*)*",
            name: "NotFound",
            component: () => import("../views/NotFoundView.vue"),
        },
    ],
});