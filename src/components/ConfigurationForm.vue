<script setup>
import { ref, onMounted } from "vue";
import { useUserProfile } from "@/composables/useUserProfile";

const { userProfile, loading, error, fetchUserProfile, updateUserProfile } =
  useUserProfile();

const formData = ref({
  displayName: "",
  photoURL: "",
  address: "",
});

const successMessage = ref("");
const isSubmitting = ref(false);

onMounted(async () => {
  await fetchUserProfile();
  formData.value = {
    displayName: userProfile.value.displayName,
    photoURL: userProfile.value.photoURL,
    address: userProfile.value.address,
  };
});

async function handleSubmit() {
  isSubmitting.value = true;
  successMessage.value = "";

  const success = await updateUserProfile(formData.value);

  isSubmitting.value = false;

  if (success) {
    successMessage.value = "Perfil atualizado com sucesso!";
    setTimeout(() => {
      successMessage.value = "";
    }, 3000);
  }
}
</script>

<template>
  <div class="configuration-form">
    <h2>Configurações do Perfil</h2>
    <p>Aqui você pode editar as informações do seu perfil e preferências.</p>

    <div v-if="error" class="error-message">{{ error }}</div>
    <div v-if="successMessage" class="success-message">
      {{ successMessage }}
    </div>

    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label for="profile-picture">Foto de Perfil</label>
        <input
          v-model="formData.photoURL"
          type="url"
          id="profile-picture"
          placeholder="URL da sua foto de perfil"
        />
      </div>

      <div class="form-group">
        <label for="name">Nome Completo</label>
        <input
          v-model="formData.displayName"
          type="text"
          id="name"
          placeholder="Digite seu nome completo"
        />
      </div>

      <div class="form-group">
        <label for="address">Endereço</label>
        <input
          v-model="formData.address"
          type="text"
          id="address"
          placeholder="Digite seu endereço"
        />
      </div>

      <button type="submit" class="btn-save" :disabled="isSubmitting">
        {{ isSubmitting ? "Salvando..." : "Salvar Alterações" }}
      </button>
    </form>
  </div>
</template>

<style scoped>
.configuration-form {
  max-width: 600px;
  margin: 0 auto;
  padding: 40px;
  background: rgba(255, 255, 255, 0.02);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.configuration-form h2 {
  color: #fff;
  font-size: 24px;
  margin-bottom: 12px;
}

.configuration-form p {
  color: rgba(255, 255, 255, 0.6);
  margin-bottom: 24px;
}

form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  color: rgba(255, 255, 255, 0.8);
  font-weight: 500;
  font-size: 14px;
}

.form-group input {
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  color: #fff;
  font-size: 14px;
  transition: border-color 0.2s;
}

.form-group input:focus {
  outline: none;
  border-color: #ef6431;
  background: rgba(255, 255, 255, 0.08);
}

.form-group input::placeholder {
  color: rgba(255, 255, 255, 0.3);
}

.btn-save {
  padding: 12px 24px;
  background: #ef6431;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
  margin-top: 12px;
}

.btn-save:hover:not(:disabled) {
  background: #d65429;
}

.btn-save:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.error-message {
  padding: 12px 16px;
  background: rgba(255, 59, 48, 0.15);
  border: 1px solid rgba(255, 59, 48, 0.3);
  border-radius: 8px;
  color: #ff6b6b;
  font-size: 14px;
  margin-bottom: 16px;
}

.success-message {
  padding: 12px 16px;
  background: rgba(76, 175, 80, 0.15);
  border: 1px solid rgba(76, 175, 80, 0.3);
  border-radius: 8px;
  color: #4caf50;
  font-size: 14px;
  margin-bottom: 16px;
}
</style>
