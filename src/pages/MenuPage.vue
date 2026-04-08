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
  <section>
    <p>Editoral Selection</p>
    <h2>THE SMOKE HEARTH</h2>
    <p>Double-aged prime rib blend</p>
    <button>
        Reserve Item
    </button>
    <p>R$ 34.90</p>
  </section>
  <nav>
    <button>
        <i class="bi bi-book-fill"></i>
        Todas
    </button>
    <button>
        <i class="bi bi-fork-knife"></i>
        Lanches
    </button>
    <button>
        <i class="bi bi-cup-straw"></i>
        Bebidas
    </button>
    <button>
        <i class="bi bi-cake-fill"></i> 
        Sobremesas
    </button>
  </nav>
  
</template>

<style scoped></style>
