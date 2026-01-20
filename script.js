const userContainer = document.getElementById("users");

fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(data => {
        data.forEach(user => {
            const div = document.createElement("div");
            div.className = "user";
            div.innerHTML = `
                <h3>${user.name}</h3>
                <p>Email: ${user.email}</p>
                <p>City: ${user.address.city}</p>
            `;
            userContainer.appendChild(div);
        });
    })
    .catch(error => {
        userContainer.innerHTML = "Error loading data";
        console.error(error);
    });
