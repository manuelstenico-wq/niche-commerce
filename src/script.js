const searchbar = document.querySelector("#search-bar textarea");
const noResultAlert = document.querySelector("#no-results")

fetch("../resources/data.json")
    .then(Response=>{
        if(!Response.ok){
            throw new Error("caricamento della lista di prodotti fallita")
        }
        return Response.json();
    }).then(products=>{
        const list=document.getElementById("coffee-selection");
        products.bevande.forEach(bevanda=>{
            var list_obj=document.createElement("li");
            list_obj.textContent=bevanda.nome+" prezzo: "+bevanda.prezzo+"$"
            if(bevanda.caffeinato==true){
                list_obj.textContent+="(la bevanda contiene caffeina)";
            }
            list_obj.className="coffe-card"
            list_obj.onclick=openWindow
            var image=document.createElement("img")
            var button=document.createElement("button")
            image.src="./../resources/"+bevanda.immagine;
            image.className="coffee-thumbnail"
            list_obj.appendChild(image)
            button.textContent="Aggiungi al carrello"
            button.className="addToCart"
            button.onclick=()=>{
                let lista=JSON.parse(localStorage.getItem('bevande')) || [];
                let bevandaAggiunta={
                    bevanda: bevanda.nome,
                    prezzo: bevanda.prezzo,
                    caffeinato: bevanda.caffeinato,
                    immagine: bevanda.immagine,
                    quantita: 1
                }
                for (let i = 0; i < lista.length; i++) {
                    if(lista[i].bevanda === bevandaAggiunta.bevanda) {
                        lista[i].quantita += 1;
                        localStorage.setItem('bevande', JSON.stringify(lista));
                        return;
                    }
                }
                lista.push(bevandaAggiunta);
                localStorage.setItem('bevande', JSON.stringify(lista));
            }
            list_obj.appendChild(button)
            list.appendChild(list_obj);

        })
    })

document.addEventListener('change', () => {
    const searchQuery = searchbar.textContent.replaceAll(new RegExp(" +"), " ").trim().toLowerCase();
    document.querySelectorAll("#coffee-selection").forEach(element => {
        if (element.firstChild.childNodes[1].textContent.includes(searchQuery) || element.firstChild.childNodes[2].textContent.includes(searchQuery)) {
            element.classList.remove("hidden");
            noResultAlert.classList.add("hidden");
            noResultAlert.innerHTML = `"Nessun testo contenente "${searchQuery}" è stato trovato`;
        } else {
            element.classList.add("hidden");
            noResultAlert.classList.add("hidden");
        }
    });
})

function openWindow(){

}
