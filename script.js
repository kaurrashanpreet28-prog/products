
var data = [
{name:"Laptop",price:50000,rating:4,cat:"Electronics"},
{name:"Phone",price:20000,rating:5,cat:"Electronics"},
{name:"Mouse",price:700,rating:4,cat:"Electronics"},
{name:"Keyboard",price:1500,rating:5,cat:"Electronics"},
{name:"Shirt",price:800,rating:4,cat:"Clothes"},
{name:"Jeans",price:1500,rating:5,cat:"Clothes"},
{name:"Jacket",price:2500,rating:4,cat:"Clothes"},
{name:"Shoes",price:1800,rating:5,cat:"Clothes"},
{name:"Novel",price:400,rating:5,cat:"Books"},
{name:"Pen",price:50,rating:3,cat:"Books"},
{name:"Notebook",price:100,rating:4,cat:"Books"},
{name:"Bag",price:1200,rating:3,cat:"Books"},
{name:"Sofa",price:15000,rating:5,cat:"Home"},
{name:"Chair",price:2000,rating:4,cat:"Home"},
{name:"Table",price:3000,rating:3,cat:"Home"},
{name:"Fan",price:2500,rating:4,cat:"Home"},
{name:"Lamp",price:900,rating:4,cat:"Home"},
{name:"Watch",price:3000,rating:4,cat:"Electronics"},
{name:"Cookbook",price:600,rating:5,cat:"Books"},
{name:"Headphones",price:2000,rating:3,cat:"Electronics"}
];
var currentList = data;

var div = document.getElementById("show");

function show(list) {
    div.innerHTML = "";
    for(var i=0;i<list.length;i++) {
        div.innerHTML +=
        "<p>" +
        list[i].name + " | ₹" +
        list[i].price + " | Rating: " +
        list[i].rating + " | " +
        list[i].cat +
        "</p>";
    }
}

show(data);
document.getElementById("sort").onchange = function() {
    var v = this.value;

    if(v=="p1") currentList.sort(function(a,b){return a.price-b.price});
    if(v=="p2") currentList.sort(function(a,b){return b.price-a.price});
    if(v=="n1") currentList.sort(function(a,b){return a.name.localeCompare(b.name)});
    if(v=="n2") currentList.sort(function(a,b){return b.name.localeCompare(a.name)});
    if(v=="r1") currentList.sort(function(a,b){return a.rating-b.rating});
    if(v=="r2") currentList.sort(function(a,b){return b.rating-a.rating});

    show(currentList);
}


document.getElementById("cat").onchange = function() {
    var c = this.value;

    if(c=="all") {
        currentList = data;
    } else {
        currentList = [];
        for(var i=0;i<data.length;i++) {
            if(data[i].cat==c) {
                currentList.push(data[i]);
            }
        }
    }

    show(currentList);
}

