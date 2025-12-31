<script setup>
import { useDrinkStore } from '@/stores/drink.js'
import DrinkCard from '@/components/DrinkCard.vue'

const store = useDrinkStore()
</script>

<template>
  <h1 class="text-6xl font-extrabold">Bebidas</h1>
  <div class="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 my-10 gap-10">
    <DrinkCard v-for="drink in store.drinks" :key="drink.id" :drink="drink" />
  </div>
</template>

<style scoped></style>
