// let todo=[]
// while(true){
// let input=prompt("Enter your choice \n [1] Add task \n [2] Display \n [3] Edit \n [4] Delete \n [5] Exit")
// //add task
// if(input==1){
//     let task=prompt("enter task")
//     todo.push(task)
// }
// //display
// else if(input==2){
//     str=``
//     for(const [index,item] of todo.entries()){
//         str+=`[${index+1}]-${item}\n`
//     }
//     alert(str)
// }
// //edit task

// else if(input==3){
//     str=``
//     for(const [index,item] of todo.entries()){
//         str+=`[${index+1}]-${item}\n`
//     }

//     let edit=prompt(`${str} \n enter id number and new task name like 'id , new_task'.....`).split(",")
//     todo[edit[0]-1]=edit[1]
    
// }

// //delete

// else if(input==4){
//     str=``
//     for(const [index,item] of todo.entries()){
//         str+=`[${index+1}]-${item}\n`
//     }


//     let deletee=prompt(`${str} \n enter delete task name`)
//     // let index=todo.indexOf(deletee)
//     // todo.splice(index,1)

//      todo.splice(deletee - 1, 1);
// }
// //exist
// else if(input==5){
//     break;
// }
// else{
//     alert("invalid choice.....")
// }
// }




// 2.todo program 


let todo = [];
let id = 1;

while (true) {
  let input = prompt("Enter your choice \n [1] Add task \n [2] Display \n [3] delete \n[4] Exit");

  // Add task
  if (input == 1) {
    let name = prompt("Enter your name:");
    let subject=prompt("enter your subject")

    todo.push({ id: id++, namee:name,sub:subject }); 
  }

  // Display tasks
  else if (input == 2) {
    let str = "";
    for (const todos of todo) {
      str += `[${todos.id}] -${todos.namee}\n (subject:${todos.sub})\n`;
    }
    alert(str);
  }
  //delete

  else if(input==3){
     let str = "";
    for (const todos of todo) {
      str += `[${todos.id}] -${todos.namee}\n (subject:${todos.sub})\n`;
    }
    let deletee=prompt(`${str} \n enter delete task name`)
    // let index=todo.indexOf(deletee)
    // todo.splice(index,1)

     todo.splice(deletee - 1, 1);

  }
  // Exit
  else if (input == 4) {
    break;
  }

  // Invalid choice
  else {
    alert("Invalid choice...");
  }
}



