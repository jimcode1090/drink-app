<script setup>
import { useDrinkStore } from '@/stores/drink.js'

const store = useDrinkStore()
defineProps({
  drink: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <div class="border border-gray-100 shadow-lg">
    <div class="overflow-hidden">
      <img
        class="hover:scale-125 transition-transform hover:rotate-2"
        :src="drink.image"
        :alt="drink.name"
      />
    </div>
    <div class="p-5">
      <h2 class="text-2xl truncate font-extrabold">{{ drink.name }}</h2>
      <button
        type="button"
        class="bg-orange-400 hover:bg-orange-500 mt-5 w-full p-3 font-bold text-white text-lg"
        @click="store.fetchDrinkById(drink.id)"
      >
        Ver Detalle
      </button>
    </div>
  </div>
</template>

<style scoped></style>
