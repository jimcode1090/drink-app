import { defineStore } from 'pinia'
import { onMounted, reactive, ref } from 'vue'
import { useAsync } from '@/composables/utilities/useAsync.js'
import { drinkService } from '@/services/drinkService.js'
import { useModalStore } from '@/stores/modal.js'

export const useDrinkStore = defineStore('beverage', () => {

  const storeModal = useModalStore()

  const categories = ref([])
  const drinks = ref([])
  const drinkDetails = ref({})

  const { loading, execute } = useAsync()

  const search = reactive({
    ingredient: '',
    category: '',
  })

  onMounted(async () => {
   await fetchCategories()
  })

  const fetchCategories = async () => {
    try {
      categories.value = await execute(() => {
        return drinkService.getCategories()
      })
    } catch (err) {
      console.error(err)
    }
  }

  const searchDrinks = async () => {
    try {
      drinks.value = await execute(() => {
        return drinkService.searchDrinks(search)
      })
    } catch (err) {
      console.error(err)
    }
  }

  const fetchDrinkById = async (id) => {
    try {

      drinkDetails.value = await execute(() => {
        return drinkService.getDrinkById(id)
      })

      storeModal.handleClickModal()
    } catch (err) {
      console.error(err)
    }
  }

  return {
    loading,
    search,
    categories,
    drinks,
    drinkDetails,
    searchDrinks,
    fetchDrinkById,
  }
})
