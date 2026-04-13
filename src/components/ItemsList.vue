<script setup>
import { computed } from "vue";

const props = defineProps({
  allItems: Array,
  activeCategory: String,
  loading: Boolean,
  sectionTitle: String,
});

const emit = defineEmits(["update:activeCategory"]);

const categories = [
  { label: "Todas", icon: "bi-book-fill", value: "Todas" },
  { label: "Lanches", icon: "bi-egg-fried", value: "Lanche" },
  { label: "Bebidas", icon: "bi-cup-straw", value: "Bebida" },
  { label: "Sobremesas", icon: "bi-cake-fill", value: "Sobremesa" },
];

const filteredItems = computed(() => {
  if (!props.allItems) return [];
  if (props.activeCategory === "Todas") return props.allItems;
  return props.allItems.filter((i) => i.category === props.activeCategory);
});

function formatPrice(price) {
  return price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
</script>

<template>
  <!-- CATEGORY NAV -->
  <nav class="cat-nav">
    <button
      v-for="cat in categories"
      :key="cat.value"
      class="cat-nav__btn"
      :class="{ active: activeCategory === cat.value }"
      @click="emit('update:activeCategory', cat.value)"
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
          <span v-if="!item.available" class="badge badge--unavail"
            >Indisponível</span
          >
          <span v-else-if="index === 0" class="badge badge--chef"
            >Escolha do Chef</span
          >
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
</template>

<style scoped>
nav {
  background: var(--bg, #111010);
}

section {
  background: var(--bg, #111010);
}

.loading-msg {
  color: var(--muted, #7a6f65);
  font-size: 14px;
  padding: 24px 0;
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
.btn-ghost:hover {
  opacity: 0.75;
}

.btn-outline {
  background: none;
  border: 1px solid var(--orange, #e8671a);
  color: var(--orange, #e8671a);
  border-radius: 40px;
  padding: 7px 18px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition:
    background 0.2s,
    color 0.2s;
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
  transition:
    background 0.2s,
    color 0.2s,
    border-color 0.2s;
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
  transition:
    border-color 0.2s,
    transform 0.2s;
}
.burger-card:hover {
  border-color: #4a4038;
  transform: translateY(-2px);
}
.burger-card--unavailable {
  opacity: 0.6;
}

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
.badge--chef {
  background: rgba(232, 103, 26, 0.85);
  color: #fff;
}
.badge--unavail {
  background: rgba(40, 35, 30, 0.9);
  color: var(--muted, #7a6f65);
  border: 1px solid #3a3530;
}

.burger-card__body {
  padding: 16px;
}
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
</style>
