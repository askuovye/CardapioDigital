<script setup>
import { ref, watch, onMounted } from "vue";
import axios from "axios";

const props = defineProps({
  category: {
    type: String,
    default: "Todas",
  },
});

const emit = defineEmits(["new-item"]);

const items = ref([]);
const loading = ref(true);
const error = ref(null);

const categoryColors = {
  Lanche: "#ff6b35",
  Bebida: "#3dffa0",
  Sobremesa: "#a78bfa",
};

async function fetchItems() {
  loading.value = true;
  error.value = null;
  try {
    const params = props.category !== "Todas" ? { category: props.category } : {};
    const res = await axios.get("/api/items", { params });
    items.value = res.data;
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
}

async function deleteItem(id) {
  try {
    await axios.delete(`/api/items/${id}`);
    items.value = items.value.filter((item) => item.id !== id);
  } catch (err) {
    error.value = err.message;
  }
}

function formatPrice(price) {
  return price.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

onMounted(fetchItems);
watch(() => props.category, fetchItems);
</script>

<template>
  <div class="menu-grid">
    <p v-if="loading" class="status-msg">Carregando itens...</p>
    <p v-if="error" class="status-msg error">Erro: {{ error }}</p>

    <template v-if="!loading">
      <article v-for="item in items" :key="item.id" class="menu-card">
        <img :src="item.image" :alt="item.name" class="item-image" />

        <div class="item-body">
          <div class="item-header">
            <span
              class="category-badge"
              :style="{ color: categoryColors[item.category] || '#fff' }"
            >
              {{ item.category.toUpperCase() }}
            </span>
            <button
              class="delete-btn"
              @click="deleteItem(item.id)"
              title="Remover item"
            >
              <i class="bi bi-trash-fill"></i>
            </button>
          </div>

          <h3 class="item-name">{{ item.name }}</h3>
          <p class="item-description">{{ item.description }}</p>

          <div class="item-footer">
            <span class="item-price">{{ formatPrice(item.price) }}</span>
            <span
              class="availability-badge"
              :class="item.available ? 'available' : 'unavailable'"
            >
              {{ item.available ? "DISPONÍVEL" : "INDISPONÍVEL" }}
            </span>
          </div>
        </div>
      </article>

      <article class="menu-card new-item-card" @click="emit('new-item')">
        <div class="new-item-content">
          <div class="plus-icon">+</div>
          <span>Novo Item</span>
        </div>
      </article>
    </template>
  </div>
</template>

<style scoped>
.menu-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 16px;
  margin-top: 20px;
}

.status-msg {
  grid-column: 1 / -1;
  color: #8a9099;
  font-size: 14px;
}

.status-msg.error {
  color: #ff6b6b;
}

.menu-card {
  display: flex;
  align-items: center;
  gap: 16px;
  background: #1e2124;
  border-radius: 16px;
  padding: 16px;
  min-height: 120px;
  position: relative;
  overflow: hidden;
  border: 1px solid #2a2d31;
  transition: border-color 0.2s;
}

.menu-card:hover {
  border-color: #3a3d42;
}

.item-image {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 12px;
  flex-shrink: 0;
  background: #2a2d31;
}

.item-body {
  flex: 1;
  min-width: 0;
}

.item-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 4px;
}

.category-badge {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
}

.delete-btn {
  background: none;
  border: none;
  color: #5a5f66;
  cursor: pointer;
  padding: 4px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  transition: color 0.2s, background 0.2s;
}

.delete-btn:hover {
  color: #ff6b6b;
  background: rgba(255, 107, 107, 0.1);
}

.item-name {
  font-size: 16px;
  font-weight: 600;
  color: #ffffff;
  margin: 0 0 4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.item-description {
  font-size: 12px;
  color: #8a9099;
  margin: 0 0 10px;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.item-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.item-price {
  font-size: 16px;
  font-weight: 700;
  color: #ff6b35;
}

.availability-badge {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.06em;
  padding: 3px 8px;
  border-radius: 6px;
}

.availability-badge.available {
  color: #3dffa0;
  background: rgba(61, 255, 160, 0.1);
  border: 1px solid rgba(61, 255, 160, 0.25);
}

.availability-badge.unavailable {
  color: #8a9099;
  background: rgba(138, 144, 153, 0.1);
  border: 1px solid rgba(138, 144, 153, 0.2);
}

.new-item-card {
  justify-content: center;
  cursor: pointer;
  border: 2px dashed #2a2d31;
  background: transparent;
}

.new-item-card:hover {
  border-color: #ff6b35;
}

.new-item-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: #5a5f66;
  transition: color 0.2s;
}

.new-item-card:hover .new-item-content {
  color: #ff6b35;
}

.plus-icon {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 2px solid currentColor;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  line-height: 1;
}

.new-item-content span {
  font-size: 13px;
  font-weight: 500;
}
</style>