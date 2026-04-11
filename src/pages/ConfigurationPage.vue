<script setup>
import HeaderMenu from "@/components/HeaderMenu.vue";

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
</template>

<style scoped></style>
