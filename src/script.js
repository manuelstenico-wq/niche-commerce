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
            list_obj.className="coffe-description"
            list_obj.onclick=openWindow
            var image=document.createElement("img")
            image.src="./../resources/"+bevanda.immagine;
            image.className="coffe-image"
            list_obj.appendChild(image)
            list.appendChild(list_obj);
        })
    })
function openWindow(){
    
}


