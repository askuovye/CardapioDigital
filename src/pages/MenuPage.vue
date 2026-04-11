<script setup>
import { ref, computed, onMounted } from "vue";
import HeaderMenu from "@/components/HeaderMenu.vue";
import axios from "axios";

defineProps({ currentPage: String });
const emit = defineEmits(["page-change"]);
function handlePageChange(page) {
  emit("page-change", page);
}

const allItems = ref([]);
const drinks = ref([]);
const featured = ref(null);
const loading = ref(true);
const activeCategory = ref("Lanche");

const categories = [
  { label: "Todas",      icon: "bi-book-fill",  value: "Todas" },
  { label: "Lanches",    icon: "bi-egg-fried",  value: "Lanche" },
  { label: "Bebidas",    icon: "bi-cup-straw",  value: "Bebida" },
  { label: "Sobremesas", icon: "bi-cake-fill",  value: "Sobremesa" },
];

const sectionTitle = computed(() => {
  const map = {
    Todas:     "Todos os Itens",
    Lanche:    "Hambúrgueres Assinatura",
    Bebida:    "Bebidas Selecionadas",
    Sobremesa: "Sobremesas",
  };
  return map[activeCategory.value];
});

const filteredItems = computed(() => {
  if (activeCategory.value === "Todas") return allItems.value;
  return allItems.value.filter((i) => i.category === activeCategory.value);
});

async function fetchItems() {
  try {
    const [allRes, drinksRes] = await Promise.all([
      axios.get("/api/items"),
      axios.get("/api/items", { params: { category: "Bebida" } }),
    ]);

    allItems.value = allRes.data;
    drinks.value = drinksRes.data;
    featured.value = allItems.value.find((i) => i.category === "Lanche") || null;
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

  <!-- CATEGORY NAV -->
  <nav class="cat-nav">
    <button
      v-for="cat in categories"
      :key="cat.value"
      class="cat-nav__btn"
      :class="{ active: activeCategory === cat.value }"
      @click="activeCategory = cat.value"
    >
      <i :class="`bi ${cat.icon}`"></i> {{ cat.label }}
    </button>
  </nav>

  <!-- ITEMS GRID -->
  <section class="section-burgers">
    <div class="section-header">
      <h4 class="section-title">{{ sectionTitle }}</h4>
      <button class="btn-ghost">Explorar Todos →</button>
    </div>

    <div v-if="loading" class="loading-msg">Carregando itens...</div>

    <div v-else class="burgers-grid">
      <article
        v-for="(item, index) in filteredItems"
        :key="item.id"
        class="burger-card"
        :class="{ 'burger-card--unavailable': !item.available }"
      >
        <div class="burger-card__image-wrap">
          <img :src="item.image" :alt="item.name" class="burger-card__image" />
          <span v-if="!item.available" class="badge badge--unavail">Indisponível</span>
          <span v-else-if="index === 0" class="badge badge--chef">Escolha do Chef</span>
        </div>
        <div class="burger-card__body">
          <h4 class="burger-card__name">{{ item.name }}</h4>
          <p class="burger-card__price">{{ formatPrice(item.price) }}</p>
          <p class="burger-card__desc">{{ item.description }}</p>
          <button class="btn-outline" :disabled="!item.available">
            {{ item.available ? "Reservar Item" : "Indisponível" }}
          </button>
        </div>
      </article>

      <p v-if="!loading && filteredItems.length === 0" class="loading-msg">
        Nenhum item encontrado nessa categoria.
      </p>
    </div>
  </section>

  <!-- CURATED DRINKS -->
  <section class="section-drinks">
    <div class="drinks-image-col">
      <div class="drinks-image-wrap">
        <img
          v-if="drinks[0]"
          :src="drinks[0].image"
          :alt="drinks[0].name"
          class="drinks-image"
        />
        <div class="drinks-quote">
          <p class="drinks-quote__text">
            "A companhia perfeita para qualquer Defumado."
          </p>
          <p class="drinks-quote__author">— Mixologista Chefe</p>
        </div>
      </div>
    </div>

    <div class="drinks-list-col">
      <h4 class="drinks-heading">BEBIDAS SELECIONADAS</h4>

      <div v-if="loading" class="loading-msg">Carregando bebidas...</div>

      <template v-else>
        <button v-for="drink in drinks" :key="drink.id" class="drink-row">
          <div class="drink-row__info">
            <h4 class="drink-row__name">{{ drink.name }}</h4>
            <p class="drink-row__desc">{{ drink.description }}</p>
          </div>
          <p class="drink-row__price">{{ formatPrice(drink.price) }}</p>
        </button>
      </template>

      <button class="btn-ghost drinks-explore">Explorar Todos →</button>
    </div>
  </section>
</template>

<style scoped>
section,
nav {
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

.btn-ghost {
  background: none;
  border: none;
  color: var(--orange, #e8671a);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  padding: 0;
  letter-spacing: 0.04em;
  transition: opacity 0.2s;
}
.btn-ghost:hover { opacity: 0.75; }

.btn-outline {
  background: none;
  border: 1px solid var(--orange, #e8671a);
  color: var(--orange, #e8671a);
  border-radius: 40px;
  padding: 7px 18px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
  margin-top: 12px;
}
.btn-outline:hover:not(:disabled) {
  background: linear-gradient(90deg, #f5642f 0%, #b03803 100%);
  color: #fff;
}
.btn-outline:disabled {
  border-color: var(--muted, #7a6f65);
  color: var(--muted, #7a6f65);
  cursor: not-allowed;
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

.cat-nav {
  display: flex;
  gap: 8px;
  padding: 20px 48px;
  border-top: 1px solid #2a2520;
  border-bottom: 1px solid #2a2520;
  background: #0e0d0b !important;
}

.cat-nav__btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  background: var(--surface2, #221f1c);
  border: 1px solid #2e2a26;
  color: var(--muted, #7a6f65);
  border-radius: 40px;
  padding: 8px 18px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s, color 0.2s, border-color 0.2s;
}

.cat-nav__btn:hover {
  color: var(--cream, #f5ede0);
  border-color: #4a4038;
}

.cat-nav__btn.active {
  background: linear-gradient(90deg, #f5642f 0%, #b03803 100%);
  border-color: transparent;
  color: #fff;
}

.section-burgers {
  padding: 48px 48px 56px;
}

.section-header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 28px;
}

.section-title {
  font-family: "Georgia", serif;
  font-size: 22px;
  font-weight: 600;
  color: var(--cream, #f5ede0);
  margin: 0;
  transition: opacity 0.2s;
}

.burgers-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 24px;
}

.burger-card {
  background: var(--surface, #1a1815);
  border-radius: 12px;
  border: 1px solid #2a2520;
  overflow: hidden;
  transition: border-color 0.2s, transform 0.2s;
}
.burger-card:hover {
  border-color: #4a4038;
  transform: translateY(-2px);
}
.burger-card--unavailable { opacity: 0.6; }

.burger-card__image-wrap {
  position: relative;
  height: 180px;
  background: #0e0d0b;
}
.burger-card__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.badge {
  position: absolute;
  top: 10px;
  left: 10px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.06em;
  padding: 3px 10px;
  border-radius: 40px;
}
.badge--chef { background: rgba(232,103,26,0.85); color: #fff; }
.badge--unavail {
  background: rgba(40,35,30,0.9);
  color: var(--muted, #7a6f65);
  border: 1px solid #3a3530;
}

.burger-card__body { padding: 16px; }
.burger-card__name {
  font-size: 15px;
  font-weight: 600;
  color: var(--cream, #f5ede0);
  margin: 0 0 4px;
}
.burger-card__price {
  font-size: 13px;
  color: var(--orange, #e8671a);
  font-weight: 600;
  margin: 0 0 8px;
}
.burger-card__desc {
  font-size: 12px;
  color: var(--muted, #7a6f65);
  margin: 0;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.section-drinks {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;
  min-height: 440px;
  border-top: 1px solid #2a2520;
}

.drinks-image-col { position: relative; overflow: hidden; }
.drinks-image-wrap {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  min-height: 440px;
}
.drinks-image {
  width: 50%;
  object-fit: contain;
  filter: brightness(0.7) saturate(0.9);
}

.drinks-quote {
  position: absolute;
  bottom: 32px;
  left: 32px;
  right: 32px;
  background: rgba(14,13,11,0.75);
  border-left: 3px solid var(--orange, #e8671a);
  padding: 16px 20px;
  border-radius: 0 8px 8px 0;
}
.drinks-quote__text {
  font-size: 14px;
  color: var(--cream, #f5ede0);
  font-style: italic;
  margin: 0 0 6px;
  line-height: 1.5;
}
.drinks-quote__author {
  font-size: 11px;
  color: var(--orange, #e8671a);
  letter-spacing: 0.1em;
  margin: 0;
  text-transform: uppercase;
}

.drinks-list-col {
  padding: 48px 48px 48px 40px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  background: var(--surface, #1a1815);
}

.drinks-heading {
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  font-size: 2em;
  letter-spacing: 0.2em;
  color: white;
  text-transform: uppercase;
  margin: 0 0 24px;
}

.drink-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: none;
  border: none;
  border-bottom: 1px solid #2a2520;
  padding: 16px 0;
  cursor: pointer;
  text-align: left;
  transition: padding-left 0.2s;
}
.drink-row:hover { padding-left: 8px; }
.drink-row:last-of-type { border-bottom: none; }
.drink-row__info { flex: 1; }
.drink-row__name {
  font-size: 15px;
  font-weight: 600;
  color: var(--cream, #f5ede0);
  margin: 0 0 3px;
}
.drink-row__desc {
  font-size: 12px;
  color: var(--muted, #7a6f65);
  margin: 0;
}
.drink-row__price {
  font-size: 14px;
  font-weight: 600;
  color: var(--orange, #e8671a);
  margin: 0;
  white-space: nowrap;
  padding-left: 16px;
}

.drinks-explore {
  margin-top: 20px;
  align-self: flex-start;
}
</style>