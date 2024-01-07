<script lang="ts" setup>
import FooterView from "./views/FooterView.vue";
import HeaderView from "./views/HeaderView.vue";
import {changeWebsiteTitle, scrollTop} from "./mixins/utils";
import AOS from "aos";
import {watch} from "vue";
import {useI18n} from "vue-i18n";
import {useRoute} from "vue-router";

const {locale} = useI18n({useScope: "global"});
const route = useRoute();

AOS.init();

changeWebsiteTitle();

watch(() => locale.value, () => {
  changeWebsiteTitle();
});

watch(route, () => {
  scrollTop();
});
</script>

<template>
  <HeaderView/>
  <RouterView/>
  <FooterView/>
  <ScrollTop/>
</template>

<style scoped>

</style>
