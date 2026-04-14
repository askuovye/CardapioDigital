<script setup>
import HeaderMenu from "@/components/HeaderMenu.vue";
import { useRouter } from "vue-router";
import ConfigurationForm from "@/components/ConfigurationForm.vue";

defineProps({
  currentPage: String,
});

const emit = defineEmits(["page-change"]);

function handlePageChange(page) {
  emit("page-change", page);
}
</script>

<template>
  <header>
    <HeaderMenu :current-page="currentPage" @page-change="handlePageChange" />
  </header>
  <section class="main-container">
    <ConfigurationForm />
  </section>
</template>

<style scoped>
.main-container {
  padding: 30px;
}
</style>
