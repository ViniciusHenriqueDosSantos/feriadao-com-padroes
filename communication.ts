const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});


class Communicator{
    async input(question: string): Promise<string> {
        return new Promise((resolve) => {
            rl.question(question, (answer: string) => {
                resolve(answer);
            });
        });
    }
}
function loggerFacade(log:string){
    console.log("\n")
    console.log(log)
    console.log("\n")
}

module.exports = { Communicator, loggerFacade };
