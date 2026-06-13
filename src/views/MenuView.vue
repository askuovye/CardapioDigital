<script setup>
import { ref, computed, onMounted } from "vue";
import HeaderMenu from "@/components/HeaderMenu.vue";
import ItemsList from "@/components/ItemsList.vue";
import DrinksList from "@/components/DrinksList.vue";
import axios from "axios";

defineProps({
  currentPage: String,
});

const emit = defineEmits(["page-change"]);

function handlePageChange(page) {
  emit("page-change", page);
}

const allItems = ref([]);
const drinks = ref([]);
const featured = ref(null);
const loading = ref(true);
const activeCategory = ref("Lanche");

const sectionTitle = computed(() => {
  const map = {
    Todas: "Todos os Itens",
    Lanche: "Hambúrgueres Assinatura",
    Bebida: "Bebidas Selecionadas",
    Sobremesa: "Sobremesas",
  };
  return map[activeCategory.value];
});

async function fetchItems() {
  try {
    const [allRes, drinksRes] = await Promise.all([
      axios.get("/api/items"),
      axios.get("/api/items", { params: { category: "Bebida" } }),
    ]);

    allItems.value = allRes.data;
    drinks.value = drinksRes.data;
    featured.value =
      allItems.value.find((i) => i.category === "Lanche") || null;
  } catch (err) {
    console.error("Erro ao buscar itens:", err.message);
  } finally {
    loading.value = false;
  }
}

function formatPrice(price) {
  return price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

onMounted(fetchItems);
</script>

<template>
  <header>
    <HeaderMenu :current-page="currentPage" @page-change="handlePageChange" />
  </header>

  <!-- HERO -->
  <section
    class="hero"
    :style="{
      backgroundImage: featured
        ? `url(${featured.image})`
        : 'url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1xITz1UpESStwaIugOOToBkNuIC9v9Ah9-Q&s)',
    }"
  >
    <div class="hero__content">
      <p class="hero__eyebrow">Seleção Editorial</p>
      <h2 class="hero__title">
        {{ featured?.name?.toUpperCase() || "THE SMOKE HEARTH" }}
      </h2>
      <p class="hero__desc">
        {{ featured?.description || "Double-aged prime rib blend" }}
      </p>
      <div class="hero__actions">
        <button class="btn-primary">
          <i class="bi bi-bookmark-fill"></i>
          Reservar Item
        </button>
        <span class="hero__price">{{
          featured ? formatPrice(featured.price) : "R$ 34,90"
        }}</span>
      </div>
    </div>
  </section>

  <!-- ITEMS LIST COMPONENT -->
  <ItemsList
    :all-items="allItems"
    :active-category="activeCategory"
    :loading="loading"
    :section-title="sectionTitle"
    @update:activeCategory="activeCategory = $event"
  />

  <!-- DRINKS LIST COMPONENT -->
  <DrinksList :drinks="drinks" :loading="loading" />
</template>

<style scoped>
section {
  background: var(--bg, #111010);
}

.loading-msg {
  color: var(--muted, #7a6f65);
  font-size: 14px;
  padding: 24px 0;
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: linear-gradient(90deg, #f5642f 0%, #b03803 100%);
  color: #fff;
  border: none;
  border-radius: 40px;
  padding: 10px 22px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}
.btn-primary:hover {
  background: linear-gradient(90deg, #d94e1f 0%, #8c2c02 100%);
}

.hero {
  display: grid;
  grid-template-columns: 1fr;
  align-items: center;
  min-height: 420px;
  padding: 60px 48px 48px;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-attachment: fixed;
}

.hero__eyebrow {
  font-size: 11px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--orange, #e8671a);
  margin: 0 0 12px;
}

.hero__title {
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  font-size: clamp(36px, 5vw, 64px);
  font-weight: 700;
  width: 60%;
  color: var(--cream, #f5ede0);
  line-height: 1;
  margin: 0 0 14px;
  letter-spacing: -0.02em;
}

.hero__desc {
  font-size: 14px;
  color: var(--muted, #7a6f65);
  margin: 0 0 28px;
  line-height: 1.6;
  max-width: 320px;
}

.hero__actions {
  display: flex;
  align-items: center;
  gap: 20px;
}

.hero__price {
  font-size: 20px;
  font-weight: 700;
  color: var(--cream, #f5ede0);
}
</style>
