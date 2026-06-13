<script setup>
import HeaderMenu from "@/components/HeaderMenu.vue";
import ProfileInform from "@/components/ProfileInform.vue";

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
  <section class="bg-base">
    <ProfileInform />
  </section>
</template>

<style scoped></style>
