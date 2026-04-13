<script setup>
import { ref } from "vue";
import PainelPage from "./pages/PainelPage.vue";
import MenuPage from "./pages/MenuPage.vue";
import ConfigurationPage from "./pages/ConfigurationPage.vue";
import RegisterPage from "./pages/RegisterPage.vue";
import LoginPage from "./pages/LoginPage.vue";

const currentPage = ref("painel");

const pages = {
  painel: PainelPage,
  menu: MenuPage,
  configuracoes: ConfigurationPage,
  register: RegisterPage,
  login: LoginPage,
};

function handlePageChange(page) {
  currentPage.value = page;
}
</script>

<template>
  <component
    :is="pages[currentPage]"
    @page-change="handlePageChange"
    :current-page="currentPage"
  />
</template>

<style>
body {
  margin: 0;
  background-color: #121212;
}
</style>
