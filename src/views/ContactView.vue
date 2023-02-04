<script lang="ts" setup>
import router from "../router";
import emailjs from "@emailjs/browser";
import {reactive, ref} from "vue";
import {useI18n} from "vue-i18n";
import {useVuelidate} from "@vuelidate/core";
import {createI18nMessage, email, required} from "@vuelidate/validators";

const submitted = ref(false);
const messageSent = ref(false);
const showMessage = ref(false);
const {t} = useI18n({useScope: "global"});
const messagePath = ({$validator}: any) => `contact.form.validations.${$validator}`;
const withI18nMessage = createI18nMessage({t, messagePath});
const requiredV = withI18nMessage(required);
const state = reactive({
  name: "",
  email: "",
  text: "",
  accept: null,
});
const rules = {
  name: {requiredV},
  email: {requiredV, email},
  text: {requiredV},
  accept: {requiredV},
};
const v$ = useVuelidate(rules, state);

const toggleDialog = () => {
  showMessage.value = !showMessage.value;
};

const resetForm = () => {
  state.name = "";
  state.email = "";
  state.text = "";
  state.accept = null;
  submitted.value = false;
};

const sendMessage = async (): Promise<number> => {
  try {
    const response = await emailjs.send(import.meta.env.VITE_SERVICE_ID, import.meta.env.VITE_TEMPLATE_ID, {
      from_name: state.name,
      to_name: "Test",
      message: state.text
    }, import.meta.env.VITE_PUBLIC_KEY);

    return response.status;
  } catch {
    return 400;
  }
};

const handleSubmit = async (isFormValid: boolean) => {
  if (!showMessage.value) {
    submitted.value = true;

    if (!isFormValid) {
      return;
    }

    const response = await sendMessage();

    if (response === 200) {
      messageSent.value = true;
    }

    if (messageSent.value) {
      resetForm();
    }

    toggleDialog();
  }
};
</script>

<template>
  <div class="flex flex-column p-4 lg:p-8">
    <TheDialog v-model:visible="showMessage" modal>
      <div class="flex flex-column align-items-center">
        <div class="m-2">
          <i
              v-if="messageSent"
              class="pi pi-check-circle text-5xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-green-500"></i>
          <i
              v-else
              class="pi pi-times-circle text-5xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-red-500"></i>
        </div>

        <div class="m-2">
          <h4 v-if="messageSent" class="text-sm font-bold">
            {{ t("contact.contactDialog.success.title") }}
          </h4>

          <h4 v-else class="text-sm font-bold">
            {{ t("contact.contactDialog.fail.title") }}
          </h4>
        </div>

        <div class="m-2">
          <p v-if="messageSent" class="text-sm">
            {{ t("contact.contactDialog.success.text") }}
          </p>

          <p v-else class="text-sm">
            {{ t("contact.contactDialog.fail.text") }}
          </p>
        </div>
      </div>

      <template #footer>
        <TheButton label="OK" @click="toggleDialog"/>
      </template>
    </TheDialog>

    <div class="flex justify-content-center">
      <div class="card">
        <h2 class="text-xl sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold">
          {{ t("contact.title") }}
        </h2>

        <p class="text-sm sm:text-sm md:text-base lg:text-lg xl:text-xl">
          {{ t("contact.text") }}
        </p>

        <form class="p-fluid" @submit.prevent="handleSubmit(!v$.$invalid)">
          <div class="p-float-label mt-4">
            <TheInputText id="name" v-model="v$.name.$model" :class="{ 'p-invalid': v$.name.$invalid && submitted }"/>
            <label
                :class="{ 'p-error': v$.name.$invalid && submitted }"
                for="name">{{ t("contact.form.name") }}<span
                class="text-red-500">*</span></label>
          </div>
          <small v-if="(v$.name.$invalid && submitted) || v$.name.$pending.$response" class="p-error">{{
              v$.name.requiredV.$message.replace("name", t("contact.form.validations.name"))
            }}</small>

          <div class="p-float-label p-input-icon-right mt-4">
            <i class="pi pi-envelope z-1"></i>
            <TheInputText
                id="email" v-model="v$.email.$model"
                :class="{ 'p-invalid': v$.email.$invalid && submitted }" aria-describedby="email-error"/>
            <label :class="{ 'p-error': v$.email.$invalid && submitted }" for="email">Email
              <span class="text-red-500">*</span>
            </label>
          </div>
          <span v-if="v$.email.$error && submitted">
              <span v-for="(error, index) of v$.email.$errors" id="email-error" :key="index">
                <small class="p-error">{{ error.$message }}</small>
              </span>
            </span>
          <small
              v-else-if="(v$.email.$invalid && submitted) || v$.email.$pending.$response"
              class="p-error">{{ v$.email.requiredV.$message.replace("Value", "Email") }}</small>

          <div class="p-float-label mt-4">
            <TheTextarea
                id="text" v-model="v$.text.$model" :auto-resize="true"
                :class="{ 'p-invalid': v$.text.$invalid && submitted }" cols="30" rows="5"/>
            <label :class="{ 'p-error': v$.text.$invalid && submitted }" for="text">Text
              <span class="text-red-500">*</span>
            </label>
          </div>
          <small
              v-if="(v$.text.$invalid && submitted) || v$.text.$pending.$response"
              class="p-error">{{ v$.text.requiredV.$message.replace("Value", "Text") }}</small>

          <div class="field-checkbox mt-4">
            <TheCheckbox
                id="accept" v-model="v$.accept.$model"
                :class="{ 'p-invalid': v$.accept.$invalid && submitted }" name="accept" value="Accept"/>
            <label
                :class="{ 'p-error': v$.accept.$invalid && submitted }"
                for="accept">{{ t("contact.form.agreements.firstPart") }}
              <RouterLink :to="router.options.routes[3].path" class="no-underline">
                <span class="text-sm text-dark-white-color underline">{{
                    t("contact.form.agreements.secondPart")
                  }}</span></RouterLink>
              <span class="text-red-500">*</span></label>
          </div>

          <TheButton
              :disabled="showMessage" :label="t('contact.form.sendMessage')"
              class="mt-4" type="submit"/>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>
