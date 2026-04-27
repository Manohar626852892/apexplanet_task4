// Notes App with Local Storage

let notes = JSON.parse(localStorage.getItem("notes")) || [];

function saveNotes(){
localStorage.setItem("notes", JSON.stringify(notes));
}

function renderNotes(){

let list = document.getElementById("noteList");
list.innerHTML = "";

notes.forEach((note,index)=>{
list.innerHTML += `
<li>
${note}
<button onclick="deleteNote(${index})">Delete</button>
</li>
`;
});

}

function addNote(){

let input = document.getElementById("noteInput");
let text = input.value.trim();

if(text === "") return;

notes.push(text);
saveNotes();
renderNotes();

input.value = "";
}

function deleteNote(index){
notes.splice(index,1);
saveNotes();
renderNotes();
}

renderNotes();


// Product Listing

let products = [
{name:"iPhone", category:"mobile", price:70000},
{name:"Samsung", category:"mobile", price:40000},
{name:"HP Laptop", category:"laptop", price:55000},
{name:"Dell Laptop", category:"laptop", price:65000}
];

function renderProducts(){

let filter = document.getElementById("filter").value;
let sort = document.getElementById("sort").value;

let data = [...products];

if(filter !== "all"){
data = data.filter(item => item.category === filter);
}

if(sort === "low"){
data.sort((a,b)=>a.price-b.price);
}

if(sort === "high"){
data.sort((a,b)=>b.price-a.price);
}

let box = document.getElementById("productList");
box.innerHTML = "";

data.forEach(item=>{
box.innerHTML += `
<div class="product">
<h3>${item.name}</h3>
<p>Category: ${item.category}</p>
<p>₹${item.price}</p>
</div>
`;
});

}

renderProducts();