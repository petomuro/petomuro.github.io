<script lang="ts" setup>
import router from "../router/index";
import {useI18n} from "vue-i18n";

const {t} = useI18n({useScope: "global"});
</script>

<template>
  <div class="flex flex-column">
    <div class="flex align-items-center p-4 lg:px-8 background-viva-dark-white-color text-viva-dark-white-color">
      <div class="mr-2">
        <h4 class="text-sm font-bold">
          {{ t("footer.footerFirstSection.title") }}
        </h4>
      </div>

      <RouterLink
          v-for="(item, index) in router.options.routes" :key="item.name"
          :class="{ 'mx-2': index >= 0 && index < router.options.routes.length - 1, 'ml-2': index === router.options.routes.length - 1 }"
          :to="item.path"
          class="no-underline">
      <span v-if="index < 3" class="text-sm text-viva-dark-white-color underline">{{
          t(`footer.footerFirstSection.labels.${String(item.name).toLowerCase()}`)
        }}</span>
      </RouterLink>
    </div>

    <div
        class="flex flex-column sm:flex-row justify-content-start lg:justify-content-between p-4 lg:px-8 background-viva-dark-white-color text-viva-dark-white-color border-top-1">
      <div class="mr-0 sm:mr-2">
        <p class="text-sm">
          &copy; 2022 {{ t("footer.footerSecondSection.title") }}.
          {{ t("footer.footerSecondSection.text") }}
        </p>
      </div>

      <div class="flex">
        <div class="ml-0 sm:ml-2 mr-2 mt-2 sm:mt-0">
          <a class="no-underline" href="https://github.com/petomuro">
            <i class="pi pi-github text-2xl text-viva-dark-white-color"></i>
          </a>
        </div>

        <div class="ml-2 mt-2 sm:mt-0">
          <a
              class="no-underline"
              href="https://sk.linkedin.com/in/peter-mur%C3%ADn-0091b1222?trk=public_profile_browsemap">
            <i class="pi pi-linkedin text-2xl text-viva-dark-white-color"></i>
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>
