const drinkContainer = document.getElementById("drinkContainer");
const groupList = document.getElementById("groupList");
const drinkCount = document.getElementById("drinkCount");

let groupDrinks = [];



// fetch drinks api
function loadDrinks(searchText) {
fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${searchText}`)
    .then(res => res.json())
    .then(data => {
    drinkContainer.innerHTML = "";

    if (!data.drinks) {
        drinkContainer.innerHTML = `<h4 class="text-danger">No drink found!</h4>`;
        return;
    }

    data.drinks.forEach(drink => {
        const div = document.createElement("div");
        div.classList.add("col-md-4", "mb-3");

        div.innerHTML = `
        <div class="card drink-card">
            <img src="${drink.strDrinkThumb}" class="card-img-top">
            <div class="card-body">
            <h5>${drink.strDrink}</h5>
            <p><strong>Category:</strong> ${drink.strCategory}</p>
            <p>${drink.strInstructions.slice(0, 15)}...</p>
            <button class="btn btn-success btn-sm" onclick="addToGroup('${drink.strDrink}',this)">Add to Group</button>
            <button class="btn btn-info btn-sm" onclick="showDetails(${JSON.stringify(drink).replace(/"/g, '&quot;')})">Details</button>
            </div>
        </div>
        `;
        drinkContainer.appendChild(div);
    });
    });
}
loadDrinks("a");
// Search
function searchDrink() {
const value = document.getElementById("searchInput").value;
loadDrinks(value);
}

// add to group
function addToGroup(name,btn) {
    if (groupDrinks.length >= 7) {
        alert("You can not add more than 7 drinks!");
        return;
    }
    groupDrinks.push(name);
    updateGroup();

    btn.disabled = true;
    btn.innerText = "Added";
    btn.classList.remove("btn-success");
    btn.classList.add("btn-secondary");
}

function updateGroup() {
    groupList.innerHTML = "";
    groupDrinks.forEach(drink => {
        const li = document.createElement("li");
        li.className = "list-group-item";
        li.innerText = drink;
        groupList.appendChild(li);
    });
    drinkCount.innerText = groupDrinks.length;
}

// modal
function showDetails(drink) {
    document.getElementById("modalTitle").innerText = drink.strDrink;

    document.getElementById("modalBody").innerHTML = `
        <img src="${drink.strDrinkThumb}" class="img-fluid w-50 d-block mx-auto mb-3">
        <p><strong>Category:</strong> ${drink.strCategory}</p>
        <p><strong>Alcoholic:</strong> ${drink.strAlcoholic}</p>
        <p><strong>Glass:</strong> ${drink.strGlass}</p>
        <p><strong>Instructions:</strong> ${drink.strInstructions}</p>
        <p><strong>Ingredient:</strong> ${drink.strIngredient1}</p>
    `;

    new bootstrap.Modal(document.getElementById("drinkModal")).show();
}
