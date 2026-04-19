const { CropFactory, cropList, FertilizedCrop } = require("./crop");
const {Communicator, loggerFacade, Crop} = require("./communication");
class Farm {
  private static instance: Farm
  private communicator = new Communicator()
  private cropFactory = new CropFactory()
  private constructor(public name: string) {}
  private crops: typeof Crop[] = []
  private day: number = 0
  public async createCropFacade() {
    loggerFacade("Which crop do you want to plant?")
    const question = `Which crop do you want to plant? \n ${cropList.map((crop: any, index: number) => `${index + 1}) ${crop}`).join("\n ")}\n`
    const answer = await this.communicator.input(question)

    const crop = this.cropFactory.createCrop(cropList[parseInt(answer) - 1])
    if (crop) {
      this.crops.push(crop)
      loggerFacade(`You planted a ${crop.name}`)
      return crop
    } else {
      loggerFacade("Crop not found")
      return null
    }
  }
  public harvestCrops() {
    const readyCrops = this.crops.filter((crop: typeof Crop) => crop.state === "ready to harvest")
    if (readyCrops.length > 0) {
      readyCrops.forEach((crop: typeof Crop) => {
        loggerFacade(`You harvested a ${crop.name}`)
        this.crops = this.crops.filter((x: typeof Crop) => x !== crop)
      })
    } else {
      loggerFacade("No crops ready to harvest")
    }
  }
  public waitAndHarvestFacade() {
    while(this.crops.length > 0){
        this.harvestCrops()
        this.nextDay()
    }

  }
  public getCropsState() {
    loggerFacade("Crops state:")
    this.crops.forEach((crop: typeof Crop) => {
      loggerFacade(`- ${crop.name}: ${crop.state}`)
    })
  }
  public nextDay(){
    this.day++
    loggerFacade(`Day ${this.day+1} has started`)
    this.crops.forEach((crop: typeof Crop) => {
      crop.grow()
    })
  }
  public fertilizeCrops() {
    this.crops.forEach((crop,i) => {
        this.crops[i]= new FertilizedCrop(crop)
    })
  }
  static getInstance(name: string) {
    if (!Farm.instance) {
      Farm.instance = new Farm(name)
    }
    return Farm.instance
  }
}

class FarmProxy {
 private farm: Farm
 constructor( farm: Farm) {
    this.farm = farm
 }
    createCropFacade() {
        loggerFacade("Proxy processing...")
        return this.farm.createCropFacade()
    }
    harvestCrops() {
        loggerFacade("Proxy processing...")
        return this.farm.harvestCrops()
    }
    waitAndHarvestFacade() {
        loggerFacade("Proxy processing...")
        return this.farm.waitAndHarvestFacade()
    }
    getCropsState() {
        loggerFacade("Proxy processing...")
        return this.farm.getCropsState()
    }
    nextDay() {
        loggerFacade("Proxy processing...")
        return this.farm.nextDay()
    }   
    fertilizeCrops() {
        loggerFacade("Proxy processing...")
        return this.farm.fertilizeCrops()
    }

}
module.exports = {Farm, FarmProxy}