import { apiClient } from '@/lib/axios.js'
import { API_CONFIG } from '@/constants/api.js'
import { Category } from '@/models/Category.js'
import { Drink } from '@/models/Drink.js'

class DrinkService {

  async getCategories() {
    try {
      const { data: { drinks } } = await apiClient.get(API_CONFIG.ENDPOINT.LIST, {
        params: {
          c: 'list',
        },
      })
      return drinks.map(Category.fromApi)
    } catch (err) {
      console.error('Error DrinkService.getCategories:', err.message)
      throw new Error('No se pudieron obtener las categorias. Por favor intenta más tarde.')
    }
  }

  async searchDrinks({ category, ingredient }) {
    try {
      const {
        data: { drinks },
      } = await apiClient(API_CONFIG.ENDPOINT.FILTER, {
        params: {
          c: `${category}`,
          i: `${ingredient}`,
        },
      })
      return drinks.map(Drink.fromApi)
    } catch (err) {
      console.error('Error DrinkService.searchRecipes:', err.message)
      throw new Error(`No se pudieron obtener la busqueda de bebida por ${category} y ${ingredient}. Por favor intenta más tarde.`)
    }
  }

  async getDrinkById(id) {
    try {
      const { data: {drinks}} = await apiClient(API_CONFIG.ENDPOINT.LOOKUP, {
        params: {
          i: id
        }
      })

      console.log(drinks[0])
    } catch (err) {
      console.error('Error DrinkService.getRecipeById:', err.message)
      throw new Error(`No se pudo obtener el detalle de la bebida con id: ${id}. Por favor intenta más tarde.`)
    }
  }

}

export const drinkService = new DrinkService()
