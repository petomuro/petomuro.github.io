<script lang="ts" setup>
import {languageLocalStorage} from "../mixins/utils";
import {computed} from "vue";
import {useI18n} from "vue-i18n";
import {useRouter} from "vue-router";

const lang = languageLocalStorage();
const items = computed(() => [
  {
    label: t(`header.${(router.options.routes[0].name as string).toLowerCase()}`),
    to: router.options.routes[0].path,
  },
  {
    label: t(`header.${(router.options.routes[1].name as string).toLowerCase()}`),
    to: router.options.routes[1].path,
  },
  {
    label: t(`header.${(router.options.routes[2].name as string).toLowerCase()}`),
    to: router.options.routes[2].path,
  },
]);
const {t, locale, availableLocales} = useI18n({useScope: "global"});
const router = useRouter();

const loadLang = () => {
  locale.value = lang.value;
};

loadLang();
</script>

<template>
  <div class="flex flex-column">
    <TheMenubar :model="items" class="px-4 lg:px-8">
      <template #end>
        <TheDropdown
            v-model="locale"
            :options="availableLocales"
            @change="lang = String(locale)"
        />
      </template>
    </TheMenubar>
  </div>
</template>

<style scoped>

</style>