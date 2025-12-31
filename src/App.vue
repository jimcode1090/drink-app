<script setup>
import CustomHeader from '@/components/CustomHeader.vue'
import CustomModal from '@/components/CustomModal.vue'
import { RouterView } from 'vue-router'
</script>
<template>
  <CustomHeader />
  <main class="container mx-auto mt-10">
    <RouterView />
  </main>
  <CustomModal />
</template>

<style scoped></style>
