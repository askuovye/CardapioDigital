<script setup>
import { ref } from "vue";
import MenuItem from "@/components/MenuItem.vue";
</script>

<template>
  <div class="information-container">
    <article>
      <div></div>
      <h4>TOTAL ITEMS</h4>
      <p>42</p>
    </article>
    <article>
      <div class="green-dot"></div>
      <h4>DISPONIVEL</h4>
      <p class="green-text">38</p>
    </article>
    <article>
      <div></div>
      <h4>PREÇO TOTAL</h4>
      <p>R$28,50</p>
    </article>
  </div>

  <nav>
    <button>Todas</button>
    <button>Lanche</button>
    <button>Bebida</button>
    <button>Sobremesa</button>
  </nav>
  <div>
    <MenuItem />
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
  min-width: 160px;
  width: 215px;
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
    position: absolute;
    top: -18px;
    right: -18px;
    width: 72px;
    height: 72px;
    background: #2a4a32;
    border-radius: 50%;
    opacity: 0.85;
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

  button {
    background: #1e2124;
    border: none;
    color: white;
    font-size: 14px;
    padding: 8px 16px;
    border-radius: 40px;
    cursor: pointer;

    &:hover {
      background: #4a392a;
      color: #ff8b3d;
    }

    &:focus {
      background: #ff6b35;
      color: black;
    }
  }
}
</style>
