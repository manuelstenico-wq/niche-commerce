const bevande_nel_carrello = JSON.parse(localStorage.getItem('bevande')) || [];
const carrello=document.getElementById("cart-items");
const totale = document.getElementById("totale");
const noItems = document.getElementById("no-items");

let costo_totale=0;

if(bevande_nel_carrello.length > 0){
    bevande_nel_carrello.forEach(bevanda=>{
        const list_obj=document.createElement("li");
        list_obj.className = "coffee-card"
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
                    <p class="value">${bevanda.prezzo.toFixed(2)}</p>
                </div>
            </div>
            <div class="quantity-container">
                <span>Quantità:</span>
                <p class="value">${bevanda.quantita}</p>
            </div>
        `;
        const aggiungi=document.createElement("button")
        aggiungi.textContent="+"
        aggiungi.onclick=()=>{
            bevanda.quantita+=1;
            localStorage.setItem('bevande', JSON.stringify(bevande_nel_carrello));
            location.reload();
        }
        const sottrai=document.createElement("button")
        sottrai.textContent="-"
        sottrai.onclick=()=>{
            bevanda.quantita-=1;
            if(bevanda.quantita==0){
                localStorage.setItem('bevande', JSON.stringify(bevande_nel_carrello.filter(item => item.nome !== bevanda.nome)));
            }else{
                localStorage.setItem('bevande', JSON.stringify(bevande_nel_carrello));
            }
            location.reload();
        }
        costo_totale+=bevanda.prezzo*bevanda.quantita;
        list_obj.appendChild(sottrai)
        list_obj.appendChild(aggiungi)
        carrello.appendChild(list_obj);
    })
    
    totale.classList.remove("invisible");
    noItems.classList.add("hidden");
} else {
    totale.classList.add("invisible");
    noItems.classList.remove("hidden");
}

totale.innerHTML=`
    <span>totale:</span>
    <div class="price">
        <span class="currency-symbol">${localStorage.getItem("currencySymbol")}</span>
        <p class="value">${costo_totale.toFixed(2)}</p>
    </div>
    `;