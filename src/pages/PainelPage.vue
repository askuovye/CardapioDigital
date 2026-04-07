<script setup>
import { ref } from 'vue';
import HeaderMenu from '@/components/HeaderMenu.vue';
import MenuList from '@/components/MenuList.vue';
</script>

<template>
    <header>
        <HeaderMenu />
    </header>
    <section>
        <MenuList />
    </section>
</template>

<style>
    section {
        padding: 30px;
    }
</style>