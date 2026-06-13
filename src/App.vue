<script setup>
import { RouterView } from "vue-router";
import { useRoute, useRouter } from "vue-router";
import { ref } from "vue";

const route = useRoute();
const router = useRouter();

function handlePageChange(page) {
  router.push({ name: page });
}
</script>

<template>
  <RouterView :current-page="route.name" @page-change="handlePageChange" />
</template>

<style>
body {
  margin: 0;
  background-color: #121212;
}
</style>
