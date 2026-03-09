const container = document.getElementById("subreddits")
const addBtn = document.getElementById("addBtn")
const modal = document.getElementById("modal")
const input = document.getElementById("subredditInput")
const submit = document.getElementById("submitSub")
const closeModalBtn = document.getElementById("closeModalBtn");

let subreddits = JSON.parse(localStorage.getItem("subs")) || []

function saveSubs(){
localStorage.setItem("subs", JSON.stringify(subreddits))
}

function skeletonLoading(el){
el.innerHTML = `
<div class="loading"></div>
<div class="loading"></div>
<div class="loading"></div>
<div class="loading"></div>
`
}

closeModalBtn.addEventListener("click", () => {
    modal.classList.add("hidden");
    input.value = ""; 
});

modal.addEventListener("click", (e)=>{
    if(e.target === modal){
        modal.classList.add("hidden");
        input.value = ""; 
    }
});

async function fetchPosts(sub){

const column = document.getElementById(sub)

skeletonLoading(column)

try{

const res = await fetch(`https://www.reddit.com/r/${sub}.json`)

if(!res.ok) throw new Error()

const data = await res.json()

const posts = data.data.children.slice(0,10)

column.innerHTML = ""

posts.forEach((p,index)=>{

const post = document.createElement("div")

post.className = "post"

post.style.opacity = 0

post.innerHTML = `
▲ ${p.data.ups}
<a href="https://reddit.com${p.data.permalink}" target="_blank">
${p.data.title}
</a>
`

column.appendChild(post)

setTimeout(()=>{
post.style.opacity = 1
post.style.transition = "opacity .4s"
}, index * 80)

})

}catch{

column.innerHTML = `<p>Failed to load r/${sub}</p>`

}

}

function createColumn(sub){

const col = document.createElement("div")

col.className = "column"

col.innerHTML = `
<h2>
r/${sub}
<span>
<button class="refresh">↻</button>
<button class="delete">✖</button>
</span>
</h2>
<div id="${sub}"></div>
`

container.appendChild(col)

col.querySelector(".refresh").addEventListener("click", ()=>fetchPosts(sub))

col.querySelector(".delete").addEventListener("click", ()=>deleteSub(sub))

fetchPosts(sub)

}

function render(){

container.innerHTML = ""

subreddits.forEach(sub=>createColumn(sub))

}

function deleteSub(sub){

subreddits = subreddits.filter(s=>s!==sub)

saveSubs()

render()

}

addBtn.addEventListener("click", ()=>{

modal.classList.remove("hidden")

input.focus()

})

submit.addEventListener("click", ()=>{

const sub = input.value.trim().toLowerCase()

if(!sub) return

if(subreddits.includes(sub)){
alert("Already added")
return
}

subreddits.push(sub)

saveSubs()

modal.classList.add("hidden")

input.value = ""

render()

})

modal.addEventListener("click", (e)=>{

if(e.target === modal){
modal.classList.add("hidden")
}

})

render()