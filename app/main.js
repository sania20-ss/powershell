const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "$ ",
});

// TODO: Uncomment the code below to pass the first stage
rl.prompt();

// command  not  found 
rl.on("line",(command)=>{
  if (command ==  "echo") {
     console.log (rl.input);
     return ;
  }

  if (command === "exit") {
   rl.close();
   return ;
 }
 console.log (`${command}: command not found`);
 rl.prompt();
})


