export class Drink {
  constructor(id, name, image) {
    this.id = id
    this.name = name
    this.image = image
  }

  static fromApi(apiData) {
    if (!apiData) {
      return new Drink()
    }

    return new Drink(apiData.idDrink, apiData.strDrink, apiData.strDrinkThumb)
  }
}
