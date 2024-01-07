<script lang="ts" setup>
import {innerHtml} from "../mixins/utils";
import {useI18n} from "vue-i18n";

const projectsCount = 9;
const {t} = useI18n({useScope: "global"});
</script>

<template>
  <div class="flex flex-column">
    <div v-for="(item, index) in projectsCount" :key="item" class="flex flex-column">
      <div
          v-if="index % 2 === 0"
          class="flex flex-wrap lg:flex-nowrap align-items-center p-4 lg:p-8 background-dark-white-color text-dark-white-color">
        <div class="flex lg:flex-1 mr-0 lg:mr-5 mb-2 lg:mb-0" data-aos="fade-right">
          <TheImage :src="t(`projects[${index}].image`)" alt="Projects image" image-class="even-project-image w-full"/>
        </div>

        <div class="flex flex-column lg:flex-1 ml-0 lg:ml-5 mt-2 lg:mt-0" data-aos="fade-left">
          <h2 class="text-xl sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold">
            {{ t(`projects[${index}].title`) }}
          </h2>

          <!-- eslint-disable vue/no-v-html -->
          <p
              class="text-sm sm:text-sm md:text-base lg:text-lg xl:text-xl"
              v-html="innerHtml(t(`projects[${index}].text`))"></p>
          <!--eslint-enable-->
        </div>
      </div>

      <div
          v-else
          class="flex flex-wrap-reverse lg:flex-nowrap align-items-center p-4 lg:p-8 background-white-dark-color text-white-dark-color">
        <div class="flex flex-column lg:flex-1 mr-0 lg:mr-5 mt-2 lg:mt-0" data-aos="fade-right">
          <h2 class="text-xl sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold">
            {{ t(`projects[${index}].title`) }}
          </h2>

          <!-- eslint-disable vue/no-v-html -->
          <p
              class="text-sm sm:text-sm md:text-base lg:text-lg xl:text-xl"
              v-html="innerHtml(t(`projects[${index}].text`))"></p>
          <!--eslint-enable-->
        </div>

        <div class="flex lg:flex-1 ml-0 lg:ml-5 mb-2 lg:mb-0" data-aos="fade-left">
          <TheImage :src="t(`projects[${index}].image`)" alt="Projects image" image-class="odd-project-image w-full"/>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
@media only screen and (min-width: 992px) {
  ::v-deep(.even-project-image) {
    box-shadow: -10rem 10rem var(--vt-c-white);
  }

  ::v-deep(.odd-project-image) {
    box-shadow: 10rem 10rem var(--vt-c-black);
  }
}
</style>
