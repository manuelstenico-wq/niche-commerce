const bevande_nel_carrello = JSON.parse(localStorage.getItem('bevande'));
const carrello=document.getElementById("cart-items");
if(bevande_nel_carrello){
    costo_totale=0;
    bevande_nel_carrello.forEach(bevanda=>{
        let list_obj=document.createElement("li");
        list_obj.textContent=bevanda.bevanda+" prezzo: "+bevanda.prezzo+"$"+" quantità: "+bevanda.quantita;
        let image=document.createElement("img")
        image.src="./../resources/"+bevanda.immagine;
        image.className="coffee-thumbnail"
        carrello.appendChild(image)
        let aggiungi=document.createElement("button")
        aggiungi.textContent="+"
        aggiungi.onclick=()=>{
            bevanda.quantita+=1;
            localStorage.setItem('bevande', JSON.stringify(bevande_nel_carrello));
            location.reload();
        }
        let sottrai=document.createElement("button")
        sottrai.textContent="-"
        sottrai.onclick=()=>{
            bevanda.quantita-=1;
            if(bevanda.quantita==0){
                localStorage.removeItem('bevande');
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
    document.getElementById("totale").textContent="Totale: "+costo_totale.toFixed(2)+"$"
}

