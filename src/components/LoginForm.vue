<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import {
  getAuth,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";

const router = useRouter();
const email = ref("");
const password = ref("");
const errorMsg = ref("");
const successMsg = ref("");
const loading = ref(false);

async function login() {
  errorMsg.value = "";
  successMsg.value = "";
  loading.value = true;
  try {
    await signInWithEmailAndPassword(getAuth(), email.value, password.value);
    router.push({ name: "painel" });
  } catch (error) {
    errorMsg.value = friendlyError(error.code);
  } finally {
    loading.value = false;
  }
}

async function forgotPassword() {
  errorMsg.value = "";
  successMsg.value = "";
  if (!email.value) {
    errorMsg.value = "Digite seu email acima para redefinir a senha.";
    return;
  }
  try {
    await sendPasswordResetEmail(getAuth(), email.value);
    successMsg.value = "Email de redefinição enviado!";
  } catch (error) {
    errorMsg.value = friendlyError(error.code);
  }
}

function friendlyError(code) {
  const map = {
    "auth/invalid-email": "Email inválido.",
    "auth/user-not-found": "Usuário não encontrado.",
    "auth/wrong-password": "Senha incorreta.",
    "auth/too-many-requests": "Muitas tentativas. Tente mais tarde.",
    "auth/invalid-credential": "Email ou senha incorretos.",
  };
  return map[code] || "Ocorreu um erro. Tente novamente.";
}
</script>

<template>
  <div class="form-wrapper">
    <!-- Header -->
    <div class="form-header">
      <span class="badge">ESTABELECIDO 2024</span>
      <h2 class="form-title">Bem-vindo de Volta</h2>
      <p class="form-subtitle">
        Digite suas credenciais para voltar à cozinha<br />
        e gerenciar seu cardápio artesanal.
      </p>
    </div>

    <!-- Fields -->
    <div class="fields">
      <!-- Email -->
      <div class="field-group">
        <label class="field-label">ENDEREÇO DE EMAIL</label>
        <input
          v-model="email"
          type="email"
          class="field-input"
          placeholder="chef@culinaryeditorial.com"
          autocomplete="email"
          @keyup.enter="login"
        />
      </div>

      <!-- Password -->
      <div class="field-group">
        <div class="label-row">
          <label class="field-label">SENHA</label>
          <button class="forgot-btn" type="button" @click="forgotPassword">
            Esqueceu a Senha?
          </button>
        </div>
        <input
          v-model="password"
          type="password"
          class="field-input"
          placeholder="••••••••"
          autocomplete="current-password"
          @keyup.enter="login"
        />
      </div>

      <!-- Feedback -->
      <p v-if="errorMsg" class="error-msg">{{ errorMsg }}</p>
      <p v-if="successMsg" class="success-msg">{{ successMsg }}</p>

      <!-- Submit -->
      <button class="btn-primary" @click="login" :disabled="loading">
        <span v-if="loading" class="spinner"></span>
        <span v-else>Entre na Cozinha</span>
      </button>
    </div>

    <!-- Register link -->
    <p class="register-link">
      Novo na família editorial?&nbsp;
      <a href="#" @click.prevent="router.push({ name: 'register' })">
        Junte-se à cozinha (Registre-se)
      </a>
    </p>
  </div>
</template>

<style scoped>
.form-wrapper {
  display: flex;
  flex-direction: column;
  gap: 0;
  width: 100%;
  max-width: 380px;
}

/* ── Header ──────────────────────── */
.form-header {
  margin-bottom: 40px;
}

.badge {
  display: inline-block;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.13em;
  color: #e8671a;
  background: rgba(232, 103, 26, 0.13);
  border: 1px solid rgba(232, 103, 26, 0.35);
  border-radius: 40px;
  padding: 4px 13px;
  margin-bottom: 20px;
}

.form-title {
  font-family: "Georgia", "Times New Roman", serif;
  font-size: clamp(28px, 3vw, 40px);
  font-weight: 700;
  color: #ffffff;
  margin: 0 0 14px;
  letter-spacing: -0.025em;
  line-height: 1.1;
}

.form-subtitle {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.42);
  line-height: 1.7;
}

/* ── Fields ──────────────────────── */
.fields {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.label-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.field-label {
  font-size: 10px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.45);
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.forgot-btn {
  background: none;
  border: none;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.38);
  cursor: pointer;
  padding: 0;
  letter-spacing: 0.01em;
  transition: color 0.2s;
}

.forgot-btn:hover {
  color: #e8671a;
}

/* Bottom-border-only input — matches the image exactly */
.field-input {
  background: rgba(20, 18, 14, 0.55);
  border: none;
  border-bottom: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 6px 6px 0 0;
  padding: 14px 16px;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.5);
  outline: none;
  width: 100%;
  transition:
    border-color 0.2s,
    color 0.2s;
}

.field-input::placeholder {
  color: rgba(255, 255, 255, 0.22);
}

.field-input:focus {
  border-bottom-color: #e8671a;
  color: #ffffff;
}

/* ── Feedback ────────────────────── */
.error-msg {
  font-size: 13px;
  color: #ff8070;
  margin: 0;
  padding: 10px 14px;
  background: rgba(255, 100, 80, 0.08);
  border: 1px solid rgba(255, 100, 80, 0.18);
  border-radius: 6px;
}

.success-msg {
  font-size: 13px;
  color: #6bffb8;
  margin: 0;
  padding: 10px 14px;
  background: rgba(107, 255, 184, 0.07);
  border: 1px solid rgba(107, 255, 184, 0.18);
  border-radius: 6px;
}

/* ── Primary button ──────────────── */
.btn-primary {
  width: 100%;
  padding: 17px;
  background: #e8671a;
  color: #fff;
  border: none;
  border-radius: 50px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  letter-spacing: 0.03em;
  transition:
    background 0.2s,
    transform 0.1s;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 56px;
  margin-top: 10px;
}

.btn-primary:hover:not(:disabled) {
  background: #cf5b16;
}

.btn-primary:active:not(:disabled) {
  transform: scale(0.985);
}

.btn-primary:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

/* ── Spinner ─────────────────────── */
.spinner {
  width: 18px;
  height: 18px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* ── Register link ───────────────── */
.register-link {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.3);
  text-align: center;
  margin-top: 36px;
  line-height: 1.7;
}

.register-link a {
  color: #e8671a;
  text-decoration: none;
  font-weight: 700;
  transition: opacity 0.2s;
}

.register-link a:hover {
  opacity: 0.78;
}
</style>
