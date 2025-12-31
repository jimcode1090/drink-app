export class DrinkDetails {
  constructor(id, name, description, type, hasAlcohol, abv) {
    this.id = id
    this.name = name
    this.description = description
    this.type = type
    this.hasAlcohol = hasAlcohol
    this.abv = abv
  }

  static fromApi (apiData){
    if (!apiData){
      return new DrinkDetails()
    }

    return new DrinkDetails(
      apiData.idIngredient,
      apiData.strIngredient,
      apiData.strDescription,
      apiData.strType,
      apiData.strAlcohol,
      apiData.abv
    )
  }
}
