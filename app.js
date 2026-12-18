const url = "https://jsonplaceholder.typicode.com/users";
const output = document.getElementById("output");
const form = document.getElementById("user-form")
 
async function LoadUser() {
  try {
    const response = await fetch(url);
    const user = await response.json();
 
    console.log("User: " + user.name);
       
    output.innerHTML = user.map(user =>`
        <ul>
            <li> User: ${user.id}</li>
            <li> User: ${user.name}</li>
            <li> User: ${user.username}</li>
            <li> User: ${user.email}</li>
        </ul>
        
        `)
        .join('=====');
 
    }
 
    catch (err) {
    console.error("Error: " + err.message);
    }
}
 


form.addEventListener('submit', (event)=> {
    event.preventDefault(); // stops refreshing the page//
    
    if(output.innerHTML === ''){
        LoadUser();
    }

    else{
        output.innerHTML = '';
    }
    
    

})

 
// // JOIN
// const Fruit = ["Banana", "Orange", "Apple"]
// let text = Fruit.join(", ")
 
// console.log(text)
 
// // MAP
// const Fruits = ['Banana', 'Orange', 'Apple'];
// let arrayFruit = Fruits.map(fruit => fruit).join(' ; ');
 
// console.log(arrayFruit)