let inp = document.getElementById("inp");
let box = document.getElementById("box");


let ms = [
    { name: "shud", cost: "50$", rasm:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSR0acN_JmgJ4UuarjRvhwRaID6d9tEHkBf5g&s"  },
    { name: "Fravn", cost: "200$", rasm:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSR0acN_JmgJ4UuarjRvhwRaID6d9tEHkBf5g&s"},
    {name:"telefon",cost:"900$",rasm:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSR0acN_JmgJ4UuarjRvhwRaID6d9tEHkBf5g&s"},
    {name:"azk",cost:"900$",rasm:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSR0acN_JmgJ4UuarjRvhwRaID6d9tEHkBf5g&s"},
    {name:"porsh", cost:"900$",rasm:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSR0acN_JmgJ4UuarjRvhwRaID6d9tEHkBf5g&s"},
];

ms.map(it => {
    box.innerHTML += `
        <div class="card">
            <img src="${it.rasm}" alt="">
            <h2>${it.name}</h2>
            <p>${it.cost}</p>
        </div>
    `;
});

inp.addEventListener("input", ()=>{ 
    box.innerHTML="";

    let result = ms.filter(it =>{
        return it.name.toLowerCase().includes(inp.value.toLocaleLowerCase())
    })

    result.map(it => {
    box.innerHTML += `
        <div class="card">
            <img src="${it.rasm}" alt="">
            <h2>${it.name}</h2>
            <p>${it.cost}</p>
        </div>
    `;
});}
)