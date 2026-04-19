const { CropSubject } = require("./crop");
class IrishPotato{
     name: string = "Irish Potato"
    growthTime: number = 5
    state: string = "growing"

    
}

class IrishPotatoAdapter extends CropSubject {
  private potato: IrishPotato

  constructor(potato: IrishPotato) {
    super()
    this.potato = potato
  }
  get name(): string {
    return this.potato.name
  }
  get growthTime(): number {
    return this.potato.growthTime
  }
  get state(): string {
    return this.potato.state
  }

  grow() {
    if (this.potato.state === "growing") {
      this.potato.growthTime--

      if (this.potato.growthTime <= 0) {
        this.potato.state = "ready to harvest"
        this.notifyObservers(this.potato.state, this.potato.name)
      }
    }
  }
}

module.exports = { IrishPotato, IrishPotatoAdapter }