<script setup>
import { RouterLink, useRoute } from 'vue-router'
import { useDrinkStore } from '@/stores/drink.js'
import { computed } from 'vue'
const route = useRoute()
const store = useDrinkStore()

const pageHome = computed(() => route.name === 'home')

const handleSubmit = () => {
  store.searchDrinks()
}
</script>
<template>
  <header class="bg-slate-800" :class="{ header: pageHome }">
    <div class="mx-auto container px-5 py-16">
      <div class="flex justify-between items-center">
        <div>
          <RouterLink :to="{ name: 'home' }">
            <img class="w-32" src="/img/logo.svg" alt="logo-beverage" />
          </RouterLink>
        </div>
        <nav class="flex gap-4 text-white">
          <RouterLink
            :to="{ name: 'home' }"
            class="uppercase font-bold"
            active-class="text-orange-500"
            >Inicio</RouterLink
          >
          <RouterLink
            :to="{ name: 'favorites' }"
            class="uppercase font-bold"
            active-class="text-orange-500"
            >Favoritos</RouterLink
          >
        </nav>
      </div>
      <form
        class="md:w-1/2 2xl:w-1/3 bg-orange-400 my-32 p-10 rounded-lg shadow space-y-6"
        v-if="pageHome"
        @submit.prevent="handleSubmit"
      >
        <div class="space-y-4">
          <label class="block text-white uppercase font-extrabold text-lg" for="ingredient">
            Nombre o Ingredientes
          </label>
          <input
            id="ingredient"
            type="text"
            v-model="store.search.ingredient"
            class="p-3 w-full rounded-lg focus:outline-none bg-white"
            placeholder="Nombre o Ingredientes. Vodka, Tequila, etc"
          />
        </div>
        <div class="space-y-4">
          <label class="block text-white uppercase font-extrabold text-lg" for="category">
            Categoría
          </label>
          <select
            v-model="store.search.category"
            id="category"
            class="p-3 w-full rounded-lg focus:outline-none bg-white"
          >
            <option value="">-- Seleccione --</option>
            <option
              v-for="category in store.categories"
              :key="category.name"
              :value="category.name"
            >
              {{ category.name }}
            </option>
          </select>
        </div>
        <input
          type="submit"
          value="Buscar Recetas"
          class="bg-orange-800 hover:bg-orange-900 cursor-pointer text-white font-extrabold w-full p-2 rounded-lg uppercase"
        />
      </form>
    </div>
  </header>
</template>

<style scoped>
.header {
  background-image: url('/img/bg.jpg');
  background-size: cover;
  background-position: center;
}
</style>
