document.addEventListener("DOMContentLoaded", function(){

const data = {
    abaya: [["MyScarf","https://myscarf.com.sa"]],
    perfume: [["Golden Scent","https://www.goldenscent.com"]],
    beauty: [["Glaze","https://glaze.sa"]],
    kids: [["Kyan Kids","https://kyankids.com"]],
    men: [["الأصيل","https://alaseel.com"]],
    dress: [["Georgina","https://georgina-fashion.com"]],
    accessories: [["Glint","https://glint-jewels.com"]],
    rising: [["متجر فكرة","https://www.instagram.com/m_idea555"]]
};

const cards = document.querySelectorAll(".card");

cards.forEach(function(card){

    card.addEventListener("click", function(){

        const category = this.getAttribute("data-cat");

        const storesDiv = document.getElementById("stores");
        const categoriesDiv = document.getElementById("categories");

        categoriesDiv.style.display = "none";
        storesDiv.style.display = "block";

        let html = `
        <button class="back" onclick="goBack()">رجوع</button>
        <h2 style="text-align:center;">المتاجر</h2>
        ;

        data[category].forEach(function(store){
            html += 
            <div class="store">
                <a href="${store[1]}" target="_blank">${store[0]}</a>
            </div>
            ;
        });

        storesDiv.innerHTML = html;

    });

});

window.goBack = function(){
    document.getElementById("categories").style.display = "grid";
    document.getElementById("stores").style.display = "none";
};

});