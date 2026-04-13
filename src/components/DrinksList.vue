<script setup>
defineProps({
  drinks: Array,
  loading: Boolean,
});

function formatPrice(price) {
  return price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
</script>

<template>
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

.section-drinks {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;
  min-height: 440px;
  border-top: 1px solid #2a2520;
  background: var(--bg, #111010);
}

.drinks-image-col {
  position: relative;
  overflow: hidden;
}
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
  background: rgba(14, 13, 11, 0.75);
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
.drink-row:hover {
  padding-left: 8px;
}
.drink-row:last-of-type {
  border-bottom: none;
}
.drink-row__info {
  flex: 1;
}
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
