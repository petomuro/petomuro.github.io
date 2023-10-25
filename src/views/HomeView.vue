<script lang="ts" setup>
import {innerHtml} from "../mixins/utils";
import router from "../router";
import {useI18n} from "vue-i18n";
import {Ref, ref, watch} from "vue";

const firstSectionDataCount = 6;
const carouselResponsiveOptions = [
  {
    breakpoint: "1399px",
    numVisible: 3,
    numScroll: 2,
  },
  {
    breakpoint: "1199px",
    numVisible: 2,
    numScroll: 1,
  },
  {
    breakpoint: "991px",
    numVisible: 1,
    numScroll: 1,
  },
];
const thirdSectionDataCount = 10;
const thirdSectionData: Ref<string[]> = ref([]);
const fourthSectionDataCount = 8;
const {t, locale} = useI18n({useScope: "global"});

const prepareThirdSectionData = () => {
  thirdSectionData.value = [];

  for (let i = 0; i < thirdSectionDataCount; i++) {
    thirdSectionData.value.push(t(`home.thirdSection.content[${i}].image`));
  }
};

prepareThirdSectionData();

watch(() => locale.value, () => {
      prepareThirdSectionData();
    }
);
</script>

<template>
  <div class="flex flex-column">
    <TheImage :src="t('home.mainImage')" alt="Main image" image-class="w-full"/>

    <div class="flex flex-column p-4 lg:p-8 background-dark-white-color text-dark-white-color" data-aos="fade-right">
      <h2 class="text-xl sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold">
        {{ t(`home.firstSection.title`) }}
      </h2>

      <table class="w-full text-sm sm:text-sm md:text-base lg:text-lg xl:text-xl">
        <caption></caption>

        <thead>
        <tr class="d-table-row flex-wrap lg:flex-nowrap">
          <th></th>
        </tr>
        </thead>

        <tbody>
        <tr v-for="(item, index) in firstSectionDataCount" :key="item" class="d-table-row flex-wrap lg:flex-nowrap">
          <td
              v-if="t(`home.firstSection.content[${index}].firstPart`) === ''"
              class="home-td hidden md:flex text-left md:text-right"
          ></td>
          <td v-else class="text-left md:text-right">
            {{ t(`home.firstSection.content[${index}].firstPart`) }}
          </td>

          <!-- eslint-disable vue/no-v-html -->
          <td>
            <span class="font-bold" v-html="innerHtml(t(`home.firstSection.content[${index}].secondPart.0`))"></span>

            {{ t(`home.firstSection.content[${index}].secondPart.1`) }}
          </td>
          <!--eslint-enable-->
        </tr>
        </tbody>
      </table>
    </div>

    <div class="flex flex-wrap lg:flex-nowrap p-4 lg:p-8 background-white-dark-color text-white-dark-color">
      <div class="flex lg:flex-1 mb-2 lg:mb-0 mr-0 lg:mr-5 mt-0 lg:-mt-7" data-aos="fade-right">
        <TheImage
            :src="t('home.secondSection.image')" alt="Second section image" class="mt-0 lg:-mt-7"
            image-class="second-section-image w-full"/>
      </div>

      <div class="flex flex-column lg:flex-1 mt-2 lg:mt-0 ml-0 lg:ml-5" data-aos="fade-left">
        <h2 class="text-xl sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold">
          {{ t('home.secondSection.title') }}
        </h2>

        <p class="text-sm sm:text-sm md:text-base lg:text-lg xl:text-xl">
          {{ t('home.secondSection.text') }}
        </p>
      </div>
    </div>
  </div>

  <div class="flex flex-column p-4 lg:p-8 background-dark-white-color text-dark-white-color" data-aos="fade-up">
    <TheCarousel
        :num-scroll="3" :num-visible="4" :responsive-options="carouselResponsiveOptions"
        :value="thirdSectionData" circular>
      <template #item="slotProps">
        <div class="m-2">
          <TheImage
              :src="slotProps.data"
              image-class="w-full" preview/>
        </div>
      </template>
    </TheCarousel>
  </div>

  <div class="flex flex-column p-4 lg:p-8 background-white-dark-color text-white-dark-color">
    <div class="flex flex-column mb-2" data-aos="fade-up">
      <h2 class="text-xl sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold">
        {{ t("home.fourthSection.title") }}
      </h2>

      <!-- eslint-disable vue/no-v-html -->
      <p
          class="text-sm sm:text-sm md:text-base lg:text-lg xl:text-xl"
          v-html="innerHtml(t('home.fourthSection.text'))"></p>
      <!--eslint-enable-->
    </div>

    <div class="flex flex-column align-items-center my-2" data-aos="fade-up">
      <RouterLink :to="router.options.routes[1].path" class="no-underline">
            <span class="text-sm sm:text-sm md:text-base lg:text-lg xl:text-xl text-white-dark-color underline">{{
                t("home.fourthSection.label")
              }}</span>
      </RouterLink>
    </div>

    <div class="flex flex-wrap lg:flex-nowrap justify-content-evenly align-items-center mt-2" data-aos="fade-up">
      <div
          v-for="(item, index) in fourthSectionDataCount" :key="item"
          :class="{ 'mr-2': index === 0, 'mx-2': index > 0 && index < fourthSectionDataCount - 1, 'ml-2': index === fourthSectionDataCount - 1 }"
          class="flex flex-column align-items-center my-2">
        <TheImage
            :src="t(`home.fourthSection.content[${index}].image`)"
            alt="Projects icon" image-class="border-circle h-5rem"/>

        <h4 class="text-sm font-bold">
          {{ t(`home.fourthSection.content[${index}].text`) }}
        </h4>
      </div>
    </div>
  </div>
</template>

<style scoped>
.d-table-row {
  display: table-row;
}

@media only screen and (max-width: 960px) {
  .d-table-row {
    display: flex;
  }
}

@media only screen and (min-device-width: 768px) and (max-device-width: 960px) {
  .home-td {
    display: none !important;
  }
}

@media only screen and (min-width: 992px) {
  ::v-deep(.second-section-image) {
    box-shadow: -10rem 0 var(--vt-c-black), -10rem 10rem var(--vt-c-black);
  }
}
</style>
