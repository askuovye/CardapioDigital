<script setup>
import { ref, onMounted } from "vue";
import HeaderMenu from "@/components/HeaderMenu.vue";
import MenuList from "@/components/MenuList.vue";
import MenuForm from "@/components/MenuForm.vue";
import { useMenuItems } from "@/composables/useMenuItems";

defineProps({
  currentPage: String,
});

const emit = defineEmits(["page-change"]);

function handlePageChange(page) {
  emit("page-change", page);
}

const showForm = ref(false);
const { fetchAllItems } = useMenuItems();

function openForm() {
  showForm.value = true;
}

function closeForm() {
  showForm.value = false;
}

function handleFormSubmit() {
  closeForm();
}

onMounted(() => {
  fetchAllItems();
});
</script>

<template>
  <header>
    <HeaderMenu :current-page="currentPage" @page-change="handlePageChange" />
  </header>
  <div class="main-container">
    <section class="menu-section">
      <MenuList @new-item="openForm" />
    </section>
    <MenuForm v-show="showForm" @close="closeForm" @submit="handleFormSubmit" />
  </div>
</template>

<style scoped>
.main-container {
  display: flex;
  flex: 1;
}

.menu-section {
  padding: 30px;
  flex: 1;
  overflow-y: auto;
}
</style>
