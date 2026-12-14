const searchbar = document.querySelector("#search-bar textarea");
const noResultAlert = document.querySelector("#no-results");
const coffeeSelection = document.querySelector("#coffee-selection");
if (localStorage.getItem("currencySymbol") !== "€") {
    localStorage.setItem("currencySymbol", "€")
}

fetch("../resources/data.json")
    .then(Response=>{
        if(!Response.ok){
            throw new Error("caricamento della lista di prodotti fallita")
        }
        return Response.json();
    }).then(products=>{
        const list=coffeeSelection;
        products.bevande.forEach(bevanda=>{
            const list_obj=document.createElement("li");
            const image=document.createElement("img")
            image.src="./../resources/"+bevanda.immagine;
            image.className="coffee-thumbnail"
            list_obj.appendChild(image)
            const div = document.createElement("div");
            div.className = "coffee-info";
            list_obj.appendChild(div);
            div.innerHTML = `
                <h3 class="name">${bevanda.nome}</h3>
                <div class="price-container">    
                    <span>prezzo:</span>
                    <div class="price">
                        <span class="currency-symbol">${localStorage.getItem("currencySymbol")}</span>
                        <p class="price-value">${bevanda.prezzo.toFixed(2)}</p>
                    </div>
                </div>
            `;
            bevanda.caffeinato==true ? div.innerHTML+="<p class='info'>Avvertenza: la bevanda contiene caffeina.</p>" : div.innerHTML+="<br>";
            list_obj.className="coffee-card"
            list_obj.onclick=openWindow
            const button=document.createElement("button")
            button.innerHTML=`Aggiungi al carrello <i class="fa fa-shopping-cart"></i>`
            button.className="addToCart"
            button.onclick=()=>{
                let lista=JSON.parse(localStorage.getItem('bevande')) || [];
                let bevandaAggiunta={
                    nome: bevanda.nome,
                    prezzo: bevanda.prezzo,
                    caffeinato: bevanda.caffeinato,
                    immagine: bevanda.immagine,
                    quantita: 1
                }
                for (let i = 0; i < lista.length; i++) {
                    if(lista[i].bevanda === bevandaAggiunta.nome) {
                        lista[i].quantita += 1;
                        localStorage.setItem('bevande', JSON.stringify(lista));
                        return;
                    }
                }
                lista.push(bevandaAggiunta);
                localStorage.setItem('bevande', JSON.stringify(lista));
            }
            div.appendChild(button)
            list_obj.appendChild(div);
            list.appendChild(list_obj);

        })
    })

function searchCoffees () {
    const originalString =  searchbar.value.replaceAll(/ +/g, " ").trim();
    const searchQuery = originalString.toLowerCase();
    let countResult = 0;
    coffeeSelection.querySelectorAll(".coffee-card").forEach(element => {
        if (element.querySelector('.coffee-info .name').textContent.toLowerCase().includes(searchQuery)) {
            element.classList.remove("hidden");
            ++countResult;
        } else {
            element.classList.add("hidden");
        }
    });
    if (countResult === 0) {
        noResultAlert.classList.remove("hidden");
        noResultAlert.innerHTML = `Nessun caffè denominato "${originalString}" trovato!`;
        coffeeSelection.classList.add("hidden");
    } else {
        noResultAlert.classList.add("hidden");
        coffeeSelection.classList.remove("hidden");
    }
};

function openWindow(){

}

searchbar.addEventListener("keydown", (event) => {
    if(event.key === "Enter") {
        event.preventDefault();
        searchCoffees();
    }
});