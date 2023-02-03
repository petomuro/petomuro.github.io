<script lang="ts" setup>
import {useI18n} from "vue-i18n";

const {t} = useI18n({useScope: "global"});
</script>

<template>
  <div class="flex flex-column">
    <TheImage :src="t('home.mainImage')" alt="Main image" image-class="w-full"/>
  </div>
</template>

<style scoped>

</style>
