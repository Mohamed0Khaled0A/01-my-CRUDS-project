let title = document.getElementById("title");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let count = document.getElementById("count");
let category = document.getElementById("category");
let create = document.getElementById("create");
let search = document.getElementById("search");
let mood = "create";
let tmp;

//get total
function getTotal()
 {
    if (price.value != "") {
        let result = (+price.value + +taxes.value + +ads.value) - +discount.value;
        total.innerHTML = result;
        total.style.background = "#040";
    }else{
        total.innerHTML = "";
        total.style.background = "#a00d02";
    }
}
//create product
let dataPro;
if (localStorage.product != null) {
    dataPro = JSON.parse(localStorage.product); 

}else{
    dataPro = [];
}
create.onclick = function () {
    let newPro = {
        title: title.value.toLowerCase(),
        price: price.value,
        taxes: taxes.value,
        ads: ads.value,
        discount: discount.value,
        total: total.innerHTML,
        count: count.value,
        category: category.value.toLowerCase()
    };

// for count
if (title.value != "" && price.value != "" && category.value != "" && newPro.count < 100) {
if (mood === "create") {
    if (newPro.count > 1) {
        for (let i = 0; i < newPro.count; i++) {
            dataPro.push(newPro);
        }
    } else {
        dataPro.push(newPro);
    }


} else {    dataPro[tmp] = newPro;
    mood = "create";
    create.innerHTML = "Create";
    count.style.display = "block";

}
    clearData()

}


//save local storage
    localStorage.setItem("product", JSON.stringify(dataPro));
    showData()
}


//clear inputs
function clearData() {
    title.value = "";
    price.value = "";
    taxes.value = "";
    ads.value = "";
    discount.value = "";
    total.innerHTML = "";
    count.value = "";
    category.value = "";
}



//read products
function showData() {
    getTotal()
    let table = "";
    for (let i = 0; i < dataPro.length; i++) {  
        table += `
            <tr>
                <td>${i + 1}</td>
                <td>${dataPro[i].title}</td>
                <td>${dataPro[i].price}</td>
                <td>${dataPro[i].taxes}</td>
                <td>${dataPro[i].ads}</td>
                <td>${dataPro[i].discount}</td>
                <td>${dataPro[i].total}</td>
                <td>${dataPro[i].count}</td>
                <td>${dataPro[i].category}</td>
                <td><button onclick="updateProduct(${i})" class="btn btn-warning">Update</button></td>
                <td><button onclick="deleteProduct(${i})" class="btn btn-danger">Delete</button></td>
            </tr>
        `;
    }
        document.getElementById("tbody").innerHTML = table;
        let btnDelete = document.getElementById("deleteAll");
        if (dataPro.length > 0) {
           btnDelete.innerHTML = `
                <button onclick="deleteAll()">Delete All (${dataPro.length})</button>
            `;
        } else {
            btnDelete.innerHTML = '';
        }
}
    showData()

//delete product
function deleteProduct(i) {
    dataPro.splice(i, 1);
    localStorage.product = JSON.stringify(dataPro);
    showData()
}  
     function deleteAll() {
        localStorage.clear();
        dataPro.splice(0);
        showData()
     }

//count products



//update product
function updateProduct(i) {
    title.value = dataPro[i].title;
    price.value = dataPro[i].price;
    taxes.value = dataPro[i].taxes;
    ads.value = dataPro[i].ads;
    discount.value = dataPro[i].discount;
    getTotal();
    count.style.display = "none";
    category.value = dataPro[i].category;
    create.innerHTML = "Update";
    mood = "update";
    tmp = i;
    scroll({
        top:0,
        behavior:'smooth'

    })

}
//search product
let searchMood = "title";
function getSearchMood(id) 
{

let search = document.getElementById("search");

 if (id == 'searchTitle') {    
    searchMood = "title";
    } else {    
        searchMood = "category";

    }
    search.placeholder = "Search By " + searchMood;
    search.focus();
    search.value = "";
    showData()  

}


function searchData(value) 

{
    let table = '';
        for (let i = 0; i < dataPro.length; i++) {
            if (searchMood == "title") {


            if (dataPro[i].title.includes(value.toLowerCase())) {
                table += `
            <tr>
                <td>${i + 1}</td>
                <td>${dataPro[i].title}</td>
                <td>${dataPro[i].price}</td>
                <td>${dataPro[i].taxes}</td>
                <td>${dataPro[i].ads}</td>
                <td>${dataPro[i].discount}</td>
                <td>${dataPro[i].total}</td>
                <td>${dataPro[i].count}</td>
                <td>${dataPro[i].category}</td>
                <td><button onclick="updateProduct(${i})" class="btn btn-warning">Update</button></td>
                <td><button onclick="deleteProduct(${i})" class="btn btn-danger">Delete</button></td>
            </tr>
        `;
            }
        
            
    } 
    else {
            if (dataPro[i].category.includes(value.toLowerCase())) {
                table += `
            <tr>
                <td>${i + 1}</td>
                <td>${dataPro[i].title}</td>
                <td>${dataPro[i].price}</td>
                <td>${dataPro[i].taxes}</td>
                <td>${dataPro[i].ads}</td>
                <td>${dataPro[i].discount}</td>
                <td>${dataPro[i].total}</td>
                <td>${dataPro[i].count}</td>
                <td>${dataPro[i].category}</td>
                <td><button onclick="updateProduct(${i})" class="btn btn-warning">Update</button></td>
                <td><button onclick="deleteProduct(${i})" class="btn btn-danger">Delete</button></td>
            </tr>
        `;
            
        }
         

            }
        }
    document.getElementById("tbody").innerHTML = table;
}

//clean data
