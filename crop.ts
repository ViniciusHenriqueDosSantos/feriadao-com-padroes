interface Crop{
    name: string
    growthTime: number
    state: string
    grow(): void
}
interface CropObserver{
    update(novice:any, cropName:string):void
}
class CropSubject{
    private observers: CropObserver[] = []
    addObserver(observer: CropObserver){
        this.observers.push(observer)
    }
    removeObserver(observer: CropObserver){
        this.observers = this.observers.filter(obs => obs !== observer)
    }
    notifyObservers(novice: any, cropName: string){
        this.observers.forEach(observer => observer.update(novice, cropName))
    }
}
class Corn extends CropSubject implements Crop{
    name: string = "corn"
    growthTime: number = 3
    state: string = "growing"
    constructor(){
        super()
    }
    update(novice: string) {
        this.state = novice;
        this.notifyObservers(novice,this.name)
    }
    grow(){
        if(this.state === "growing"){
            this.growthTime--
            if(this.growthTime <= 0){
                this.update("ready to harvest")
            }
        }
    }
}
class Wheat extends CropSubject implements Crop{
    name: string = "wheat"
    growthTime: number = 5
    state: string = "growing"
    constructor(){
        super()
    }
    update(novice: string) {
        this.state = novice;
        this.notifyObservers(novice,this.name)
    }
    grow(){
        if(this.state === "growing"){
            this.growthTime--
            if(this.growthTime <= 0){
                this.update("ready to harvest")
            }
        }
    }
}
class CropFactory{
    createCrop(name: string):  Crop | null {
        console.log(name,"namee")
        switch (name) {
            case "corn":
                const corn = new Corn();
                const cornObserver = new CropObserver();
                corn.addObserver(cornObserver);
                return corn;
            case "wheat":
                const wheat = new Wheat();
                const wheatObserver = new CropObserver();
                wheat.addObserver(wheatObserver);
                return wheat;
            case "irish potato":
                
                const { IrishPotato, IrishPotatoAdapter } = require("./foreignCrops");
                const potato = new IrishPotato()
                const adapted = new IrishPotatoAdapter(potato)
                adapted.addObserver(new CropObserver())
                return adapted
            default:
                return null;
        }
    }
}
class FertilizedCrop  extends CropSubject implements Crop{
    private crop:Crop
    constructor(crop: Crop) { 
        super()
 
        this.crop = crop
    }
    get name(): string {
        return "Fertilized " + this.crop.name
    }
    get growthTime(): number {
        return this.crop.growthTime
    }
    get state(): string {
        return this.crop.state
    }
    grow(): void {
        this.crop.grow()
        this.crop.grow()
    }
}
class CropObserver implements CropObserver{
    update(novice: any, cropName: string): void {
        console.log(`The crop ${cropName} is now ${novice}`)
    }
}
const cropList = ["corn", "wheat", "irish potato"]
module.exports = { CropFactory, cropList, CropSubject, FertilizedCrop }