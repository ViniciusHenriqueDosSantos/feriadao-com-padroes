// my idea is a farm
/*
list of the patterns:
- observer v
- singleton v
- facade v
- decorator v
- proxy v
- factory v
- adaptator v
*/
const {Farm,FarmProxy} = require("./farm");
const {Communicator, loggerFacade} = require("./communication");

async function main(){
    const communicator= new Communicator()
    let playing = true
    const farm = Farm.getInstance("My Farm")
    const farmProxy = new FarmProxy(farm)
    while(playing){
        loggerFacade("You can: \n 1) Plant a crop \n 2) Harvest a crop \n 3) Check the status of crops \n 4) Go to next day \n 5) Wait and harvest \n 6) Fertilize crops \n 7) Exit")
        const answer = await communicator.input("What do you want to do? ")
        switch (answer) {
            case "1":
                await farmProxy.createCropFacade()
                break;
            case "2":
                farmProxy.harvestCrops()
                break;
            case "3":
                farmProxy.getCropsState()
                break;
            case "4":
                farmProxy.nextDay()
                break;
            case "5":
                farmProxy.waitAndHarvestFacade()
                break;
            case "6":
                  farmProxy.fertilizeCrops()

                    break;
            case "7":
                 loggerFacade("Goodbye!")
                playing = false
                break;
            default:
                loggerFacade("Invalid option")
                break;
        }
    }
}
main()