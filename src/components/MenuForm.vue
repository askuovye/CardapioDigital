<script setup>
import { ref } from "vue";
import { useMenuItems } from "@/composables/useMenuItems";

const emit = defineEmits(["close", "submit"]);

const { addItem } = useMenuItems();

const form = ref({
  image: "",
  name: "",
  description: "",
  price: "",
  category: "",
  available: true,
});

const loading = ref(false);
const error = ref(null);

async function handleSubmit() {
  if (!form.value.name || !form.value.price || !form.value.category) {
    error.value = "Preencha todos os campos obrigatórios";
    return;
  }

  loading.value = true;
  error.value = null;
  try {
    await addItem({
      name: form.value.name,
      description: form.value.description,
      price: Number(form.value.price),
      category: form.value.category,
      image: form.value.image || "https://placehold.co/80x80/2a2d31/fff?text=?",
      available: form.value.available,
    });
    emit("submit");
    resetForm();
  } catch (err) {
    error.value =
      err.response?.data?.error || err.message || "Erro ao adicionar item";
  } finally {
    loading.value = false;
  }
}

function resetForm() {
  form.value = {
    image: "",
    name: "",
    description: "",
    price: "",
    category: "",
    available: true,
  };
}

function handleClose() {
  emit("close");
  resetForm();
  error.value = null;
}
</script>

<template>
  <div class="form-panel">
    <h3 class="panel-title">Cadastrar Item</h3>

    <p v-if="error" class="error-msg" role="alert">{{ error }}</p>

    <form @submit.prevent="handleSubmit">
      <div class="form-group full-width">
        <label for="image">URL da Imagem</label>
        <input
          type="text"
          id="image"
          v-model="form.image"
          placeholder="Ex: https://link-da-imagem.com/foto.jpg"
        />
      </div>

      <div class="form-group full-width">
        <label for="name">Nome do Item</label>
        <input
          type="text"
          id="name"
          v-model="form.name"
          placeholder="Ex: Burger Bacon"
          required
        />
      </div>

      <div class="form-group full-width">
        <label for="description">Descrição</label>
        <textarea
          id="description"
          v-model="form.description"
          placeholder="Ex: Carne 180g, queijo cheddar e bacon."
          rows="3"
        ></textarea>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label for="price">Preço (R$)</label>
          <input
            type="number"
            id="price"
            v-model="form.price"
            step="0.01"
            placeholder="0,00"
            required
          />
        </div>

        <div class="form-group">
          <label for="category">Categoria</label>
          <div class="select-wrapper">
            <select id="category" v-model="form.category" required>
              <option value="Lanche">Lanche</option>
              <option value="Sobremesa">Sobremesa</option>
              <option value="Bebida">Bebida</option>
            </select>
          </div>
        </div>
      </div>

      <div class="toggle-group">
        <span class="toggle-label">Disponível no menu</span>
        <label class="switch">
          <input type="checkbox" v-model="form.available" />
          <span class="slider"></span>
        </label>
      </div>

      <button type="submit" class="submit-btn" :disabled="loading">
        {{ loading ? "Salvando..." : "Cadastrar" }}
      </button>
    </form>

    <div class="editorial-card">
      <div class="tip-icon">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path
            d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"
          ></path>
          <line x1="9" y1="18" x2="15" y2="18"></line>
          <line x1="10" y1="22" x2="14" y2="22"></line>
        </svg>
      </div>
      <p>
        <span class="highlight">Dica Editorial:</span>
        Use fotos com fundo neutro e luz natural para valorizar os pratos.
      </p>
    </div>
  </div>
</template>

<style scoped>
/* Main Container */
.form-panel {
  background-color: #1e1b1a; /* Dark warm cocoa */
  width: 360px;
  margin: 50px 30px;
  padding: 32px;
  border-radius: 16px;
  color: #ffffff;
  font-family: "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
}

.panel-title {
  font-size: 22px;
  font-weight: 600;
  margin: 0 0 24px 0;
  color: #fff;
}

form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

label {
  font-size: 11px;
  font-weight: 700;
  color: #8c8887;
  text-transform: uppercase;
  letter-spacing: 0.8px;
}

/* Inputs, Selects & Textarea */
input[type="text"],
input[type="number"],
textarea,
select {
  background-color: #2a2625;
  border: 1px solid #3d3938;
  border-radius: 6px;
  padding: 12px;
  color: #fff;
  font-size: 14px;
  transition: border-color 0.2s;
  font-family: inherit; /* Ensures font matches inputs */
}

textarea {
  resize: none; /* Prevents breaking the layout */
}

input:focus,
select:focus,
textarea:focus {
  outline: none;
  border-color: #ff6b35;
}

input::placeholder,
textarea::placeholder {
  color: #5a5756;
}

/* Select Styling */
.select-wrapper {
  position: relative;
}

.select-wrapper::after {
  content: "▼";
  font-size: 10px;
  color: #8c8887;
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
}

select {
  appearance: none;
  width: 100%;
}

/* Toggle Switch */
.toggle-group {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 8px;
}

.toggle-label {
  font-size: 11px;
  text-transform: uppercase;
  font-weight: 700;
  color: #8c8887;
}

.switch {
  position: relative;
  display: inline-block;
  width: 44px;
  height: 24px;
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #3d3938;
  transition: 0.3s;
  border-radius: 24px;
}

.slider:before {
  position: absolute;
  content: "";
  height: 18px;
  width: 18px;
  left: 3px;
  bottom: 3px;
  background-color: white;
  transition: 0.3s;
  border-radius: 50%;
}

input:checked + .slider {
  background-color: #ff6b35;
}

input:checked + .slider:before {
  transform: translateX(20px);
}

/* Submit Button */
.submit-btn {
  background-color: #ff6b35;
  color: #1e1b1a;
  border: none;
  border-radius: 30px;
  padding: 14px;
  font-weight: 800;
  font-size: 14px;
  cursor: pointer;
  margin-top: 10px;
  transition:
    transform 0.1s,
    background 0.2s;
}

.submit-btn:active {
  transform: scale(0.98);
}

/* Editorial Card */
.editorial-card {
  background-color: #26211e;
  border: 1px solid #362e2a;
  border-radius: 12px;
  padding: 16px;
  margin-top: 24px;
  display: flex;
  gap: 12px;
}

.tip-icon {
  color: #ff6b35;
  flex-shrink: 0;
}

.editorial-card p {
  margin: 0;
  font-size: 12px;
  line-height: 1.6;
  color: #a39b98;
}

.highlight {
  color: #ff7d4d;
  font-weight: 700;
}

.error-msg {
  color: #ff5555;
  font-size: 12px;
  margin-bottom: 15px;
  background: rgba(255, 85, 85, 0.1);
  padding: 8px;
  border-radius: 4px;
}
</style>
