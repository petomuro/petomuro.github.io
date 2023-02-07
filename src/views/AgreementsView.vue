<script lang="ts" setup>
import {useI18n} from "vue-i18n";

const {t} = useI18n({useScope: "global"});
</script>

<template>
  <div class="flex flex-column">
    <div class="flex flex-column p-4 lg:p-8">
      <h2 class="text-xl sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold">
        {{ t("agreements.title") }}
      </h2>

      <p class="text-sm sm:text-sm md:text-base lg:text-lg xl:text-xl">
        {{ t("agreements.text") }}
      </p>
    </div>
  </div>
</template>

<style scoped>

</style>
