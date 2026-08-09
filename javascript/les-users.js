/*function handleResponse(response) {
  return response.json();
}

const handleDate = (data) => {
  console.log(data);
};

function fetchUsers() {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then((response) => handleResponse(response))
    .then((data) => handleDate(data));
}
*/

let users = [];

function handleResponseMap(response) {
  if (!response.ok) {
    throw new Error(`Erreur HTTP : ${response.status}`);
  }
  return response.json();
}

function handleDateMap(data) {
  users = data;

  const usersTable = users
    .map(
      ({name,phone,email,username,website,address:{city}}) =>
        `<tr>
        <td>${name}</td>
        <td>${phone}</td>
        <td>${email}</td>
        <td>${username}</td>
        <td>${website}</td>
        <td>${city}</td>
      </tr>
    `,
    )
    .join("");

  document.getElementById("users-body").innerHTML = usersTable;

  // Les GRILLES
  const usersCards = users
    .map(
      (user) =>
        `        
      <article>
        <h2>${user.name}</h2>
        <p><strong>Téléphone : </strong>${user.phone}</p>
        <p><strong>E-mail : </strong>${user.email}</p>
        <p><strong>Nom-d-utilisateur : </strong>${user.username}</p>
        <p><strong>Site web : </strong>${user.website}</p>
      </article>
    `,
    )
    .join("");

  document.getElementById("users-grid").innerHTML = usersCards;
}

/*
const search = () => {
  const searchInput = document.getElementById("inputId").value.toLowerCase();

  const donneesFiltrees = users.filter((user) => {
    const name = user.name;
    return name.toLowerCase().indexOf(searchInput) > -1;
  });

  document.getElementById("users-body").innerHTML = donneesFiltrees
    .map(
      (user) =>
        `<tr>
        <td>${user.name}</td>
        <td>${user.phone}</td>
        <td>${user.email}</td>
        <td>${user.username}</td>
        <td>${user.website}</td>
      </tr>
    `,
    )
    .join("");

  document.getElementById("users-grid").innerHTML = donneesFiltrees
    .map(
      (user) =>
        `        
      <article>
        <h2>${user.name}</h2>
        <p><strong>Téléphone : </strong>${user.phone}</p>
        <p><strong>E-mail : </strong>${user.email}</p>
        <p><strong>Nom-d-utilisateur : </strong>${user.username}</p>
        <p><strong>Site web : </strong>${user.website}</p>
      </article>
    `,
    )
    .join("");
};
*/

///////////// CLASSER LES DONNEES PAR ORDRE...

function renderUsers(params) {
  document.getElementById("users-body").innerHTML = params
    .map(
      ({name,phone,email,username,website,address:{city}}) =>
        `<tr>
        <td>${name}</td>
        <td>${phone}</td>
        <td>${email}</td>
        <td>${username}</td>
        <td>${website}</td>
        <td>${city}</td>
      </tr>
    `,
    )
    .join("");

  document.getElementById("users-grid").innerHTML = params
    .map(
      ({name,phone,email,username,website}) =>
        `        
      <article>
        <h2>${name}</h2>
        <p><strong>Téléphone : </strong>${phone}</p>
        <p><strong>E-mail : </strong>${email}</p>
        <p><strong>Nom-d-utilisateur : </strong>${username}</p>
        <p><strong>Site web : </strong>${website}</p>
      </article>
    `,
    )
    .join("");
}

let sortAsc = true;

function updateDisplay(params) {
  const filterCritere = document.getElementById("inputId").value.toLowerCase();
  const sortSelecteur = document.getElementById("sortSelect").value;
  
  //FILTRAGE
  let resustat = users.filter((user) =>
    user.name.toLowerCase().includes(filterCritere),
  );  

  //TRI LORSQUE UN CHAMP EST SELECTIONEE
  if (sortSelecteur) {
    resustat = [...resustat].sort((a, b) => {
      const valA = a[sortSelecteur].toString().toLowerCase();
      const valB = b[sortSelecteur].toString().toLowerCase();
      return sortAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
    });
  }
  renderUsers(resustat);
}

// CHOISIR L'AFFICHAGE GRILLE OU TABLEAU
function lesVues(view) {
  document.getElementById("table-container").style.display =
    view === "table" ? "block" : "none";
  document.getElementById("users-grid").style.display =
    view === "grid" ? "flex" : "none";

  document
    .getElementById("btn-tableau")
    .classList.toggle("active", view === "table");
  document
    .getElementById("btn-grille")
    .classList.toggle("active", view === "grid");
}

function fetchUsers() {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then((response) => handleResponseMap(response))
    .then((data) => handleDateMap(data))
    .then(() => lesVues("table"))
    .catch((error) => {
      console.error("Erreur lors de la recuperation des utilisateurs: ", error);
    });
}

/*
function fetchUsers() {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then((response) => handleResponseMap(response))
    .then((data) => handleDateMap(data))
    .catch((error) => {
      console.error("Erreur lors de la recuperation des utilisateurs: ", error);
    });

}
*/
