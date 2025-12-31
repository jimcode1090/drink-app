export class Category {
  constructor(name) {
    this.name = name
  }

  static fromApi(apiData) {
    if (!apiData) {
      return new Category()
    }

    return new Category(apiData.strCategory)
  }
}
