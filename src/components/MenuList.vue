<script setup>
import { ref, computed, onMounted } from "vue";
import axios from "axios";
import MenuItem from "@/components/MenuItem.vue";

const activeCategory = ref("Todas");
const categories = ["Todas", "Lanche", "Bebida", "Sobremesa"];
const allItems = ref([]);
const loading = ref(true);

const menuItemRef = ref(null);

async function fetchAllItems() {
  try {
    const res = await axios.get("/api/items");
    allItems.value = res.data;
  } catch (err) {
    console.error("Failed to fetch items:", err);
  } finally {
    loading.value = false;
  }
}

const totalItems = computed(() => allItems.value.length);

const availableItems = computed(
  () => allItems.value.filter((item) => item.available).length,
);

const totalPrice = computed(() =>
  allItems.value.reduce((sum, item) => sum + item.price, 0),
);

function formatPrice(price) {
  return price.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function selectCategory(cat) {
  activeCategory.value = cat;
}

onMounted(fetchAllItems);
</script>

<template>
  <div class="information-container">
    <article>
      <div></div>
      <h4>TOTAL ITEMS</h4>
      <p>{{ totalItems }}</p>
    </article>
    <article>
      <div class="green-dot"></div>
      <h4>DISPONIVEL</h4>
      <p class="green-text">{{ availableItems }}</p>
    </article>
    <article>
      <div></div>
      <h4>PREÇO TOTAL</h4>
      <p>{{ formatPrice(totalPrice) }}</p>
    </article>
  </div>

  <nav>
    <button
      v-for="cat in categories"
      :key="cat"
      :class="{ active: activeCategory === cat }"
      @click="selectCategory(cat)"
    >
      {{ cat }}
    </button>
  </nav>

  <div>
    <MenuItem :category="activeCategory" />
  </div>
</template>

<style scoped>
div.information-container {
  display: flex;
  gap: 20px;
  margin-top: 20px;
}

article {
  display: inline-block;
  background: #1e2124;
  border-radius: 16px;
  padding: 20px 24px 24px;
  min-width: 215px;
  position: relative;
  overflow: hidden;

  div {
    position: absolute;
    top: -18px;
    right: -18px;
    width: 72px;
    height: 72px;
    background: #57372b;
    border-radius: 50%;
    opacity: 0.85;
  }

  .green-dot {
    background: #2a4a32;
  }

  .green-text {
    font-family: sans-serif;
    font-size: 36px;
    font-weight: 600;
    color: #3dffa0;
    margin: 0;
    line-height: 1;
  }

  h4 {
    font-family: sans-serif;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.08em;
    color: #8a9099;
    margin: 0 0 6px;
    text-transform: uppercase;
  }

  p {
    font-family: sans-serif;
    font-size: 36px;
    font-weight: 600;
    color: white;
    margin: 0;
    line-height: 1;
  }
}

nav {
  margin-top: 20px;
  display: flex;
  gap: 12px;
  margin: 30px 0;

  button {
    background: #1e2124;
    border: none;
    color: white;
    font-size: 14px;
    padding: 8px 16px;
    border-radius: 40px;
    cursor: pointer;
    transition:
      background 0.2s,
      color 0.2s;

    &:hover {
      background: #4a392a;
      color: #ff8b3d;
    }

    &.active {
      background: #ff6b35;
      color: black;
    }
  }
}
</style>
