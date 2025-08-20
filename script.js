let container = document.querySelector(".container");
let inputField = document.querySelector("#input"); // Corrected the selector to match the input ID
let addBtn = document.querySelector(".addBtn");

const API = "https://68a45fc6c123272fb9b271dc.mockapi.io/api";

addBtn.addEventListener("click", createTodo);

async function fetchData() {
   const res = await fetch(API); // Use the API constant
   const data = await res.json();
   console.log("Fetched data:", data); // Added a log for fetched data
   data.forEach((item) => { // Changed map to forEach since we are not returning anything
      let div = document.createElement("div");
      div.className = "block-3"; // Set the class name for the new div
      div.innerHTML = `
         <div>
            <p>${item.name}</p>
            <button class="editBtn">Edit</button>
            <button class="saveBtn">Save</button>
            <button class="deleteBtn">Delete</button>
         </div>
      `;
      container.append(div);
   });
}

function createTodo() {
   let value = inputField.value; // Use the correct input field variable
   console.log(value);

   // Optionally, you can add the new todo to the container
   if (value) {
      let div = document.createElement("div");
      div.className = "block-3"; // Set the class name for the new div
      div.innerHTML = `
         <div>
            <p>${value}</p>
            <button class="editBtn">Edit</button>
            <button class="saveBtn">Save</button>
            <button class="deleteBtn">Delete</button>
         </div>
      `;
      container.append(div);
      inputField.value = ""; // Clear the input field after adding the todo
   } else {
      console.log("Input is empty"); // Log if the input is empty
   }
}

// Call fetchData to load existing todos when the page loads
fetchData();


// createtodo();
// inputvalue.addEventListener("input , createtodo")

  fetchData();




  

// let container = document.querySelector(".container");
// let inputvalue = document.querySelector("#inputvalue");
// let addBtn = document.querySelector(".addBtn");

// const API = "https://68a45fc6c123272fb9b271dc.mockapi.io/api/todos"; // ✅ specify resource

// addBtn.addEventListener("click", createtodo);

// async function fetchData() {
//    try {
//       const res = await fetch(API);
//       const data = await res.json();

//       data.forEach((item) => {
//          let div = document.createElement("div");
//          div.classList.add("todoContainer", "block-3");

//          div.innerHTML = `
//             <div>
//                <p>${item.name}</p>
//                <button>edit</button>
//                <button>save</button>
//                <button>delete</button>
//             </div>
//          `;
//          container.append(div);
//       });
//    } catch (err) {
//       console.error("Error fetching data:", err);
//    }
// }

// function createtodo() {
//    let value = inputvalue.value.trim();
//    if (value) {
//       console.log("New todo:", value);
//       // You can POST to API here
//    }
// }

// inputvalue.addEventListener("input", createtodo);

// fetchData();
// =