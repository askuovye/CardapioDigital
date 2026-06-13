import { ref, computed } from "vue";
import axios from "axios";

// Shared reactive state
const items = ref([]);
const loading = ref(false);
const error = ref(null);

export function useMenuItems() {
  // Fetch all items from API
  async function fetchAllItems() {
    loading.value = true;
    error.value = null;
    try {
      const res = await axios.get("/api/items");
      items.value = res.data;
    } catch (err) {
      error.value = err.message;
      console.error("Failed to fetch items:", err);
    } finally {
      loading.value = false;
    }
  }

  // Fetch items by category
  async function fetchItemsByCategory(category) {
    loading.value = true;
    error.value = null;
    try {
      const params = category !== "Todas" ? { category } : {};
      const res = await axios.get("/api/items", { params });
      return res.data;
    } catch (err) {
      error.value = err.message;
      console.error("Failed to fetch items:", err);
      return [];
    } finally {
      loading.value = false;
    }
  }

  // Add new item
  async function addItem(itemData) {
    try {
      const res = await axios.post("/api/items", itemData);
      items.value.push(res.data);
      return res.data;
    } catch (err) {
      error.value = err.response?.data?.error || "Erro ao adicionar item";
      throw err;
    }
  }

  // Delete item
  async function deleteItem(id) {
    try {
      await axios.delete(`/api/items/${id}`);
      items.value = items.value.filter((item) => item.id !== id);
    } catch (err) {
      error.value = err.message;
      throw err;
    }
  }

  // Update existing item
  async function updateItem(id, itemData) {
    try {
      const res = await axios.patch(`/api/items/${id}`, itemData);
      const index = items.value.findIndex((item) => item.id === id);
      if (index !== -1) {
        items.value[index] = res.data;
      }
      return res.data;
    } catch (err) {
      error.value = err.message;
      throw err;
    }
  }

  // Computed properties
  const totalItems = computed(() => items.value.length);

  const availableItems = computed(
    () => items.value.filter((item) => item.available).length,
  );

  const totalPrice = computed(() =>
    items.value.reduce((sum, item) => sum + item.price, 0),
  );

  const itemsByCategory = (category) => {
    if (category === "Todas") return items.value;
    return items.value.filter((item) => item.category === category);
  };

  return {
    // State
    items,
    loading,
    error,

    // Methods
    fetchAllItems,
    fetchItemsByCategory,
    addItem,
    deleteItem,
    updateItem,

    // Computed properties
    totalItems,
    availableItems,
    totalPrice,
    itemsByCategory,
  };
}
