const searchbar = document.querySelector("#search-bar textarea");
const noResultAlert = document.querySelector("#no-results")

fetch("data.json")
    .then(Response=>{
        if(!Response.ok){
            throw new Error("caricamento della lista di prodotti fallita")
        }
        return Response.json();
    }).then(products=>{
        const list=document.getElementById("coffe-selection");
        products.bevande.forEach(bevanda=>{
            const list_obj=document.createElement("li");
            list_obj.textContent=bevanda.nome+" prezzo: "+bevanda.prezzo+"$"
            if(bevanda.caffeinato==true){
                list_obj.textContent+="(la bevanda contiene caffeina)";
            }
            list_obj.textContent+=bevanda.immagine;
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