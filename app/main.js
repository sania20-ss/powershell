const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "$ ",
});
const  builtins = ["echo", "exit", "type"]
// TODO: Uncomment the code below to pass the first stage
rl.prompt();



// command  not  found 
rl.on("line",(command)=>{
  if (command.startsWith("type ")) {
    const  cmd =  command.slice(5);

    if (builtins.includes(cmd)){
      console.log(`${cmd} is a shell builtin`);

    }
    else {
      console.log(`${cmd} not found`);
    }
  } 
  

  if (command.startsWith ("echo ")) {
     console.log (command.slice(5));
    
  }

  else if (command === "exit") {
   rl.close();
   return ;
 }
 else {
   console.log (`${command}: command not found`);
  
 }
 rl.prompt();

})
 
