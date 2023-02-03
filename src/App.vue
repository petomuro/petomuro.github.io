<script lang="ts" setup>
import FooterView from "./views/FooterView.vue";
import HeaderView from "./views/HeaderView.vue";
import {changeWebsiteTitle} from "./mixins/utils";
import {watch} from "vue";
import {useI18n} from "vue-i18n";

const {locale} = useI18n({useScope: "global"});

changeWebsiteTitle();

watch(() => locale.value, () => {
  changeWebsiteTitle();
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
