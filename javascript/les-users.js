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
  console.log(data);

  const usersTable = users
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

  document.getElementById("users-body").innerHTML = usersTable;
  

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

function fetchUsers() {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then((response) => handleResponseMap(response))
    .then((data) => handleDateMap(data))
    .catch((error) => {
      console.error("Erreur lors de la recuperation des utilisateurs: ", error);
    });
}


