
const loadBtn = document.getElementById("loadBtn");
const nextBtn = document.getElementById("next");

let userId = 1;

// Function to fetch user data
function loadUser(id) {

    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)

        // Convert response into JSON
        .then(response => {

            if (!response.ok) {
                throw new Error("User not found");
            }

            return response.json();
        })

        // Display user data
        .then(data => {

            document.getElementById("name").innerText = data.name;
            document.getElementById("email").innerText = data.email;

        })

        // Handle errors
        .catch(error => {
            console.log("Error:", error);
            alert("Failed to load user!");
        });
}

// Load User button
loadBtn.addEventListener("click", function () {

    userId = 1;
    loadUser(userId);

});

// Next User button
nextBtn.addEventListener("click", function () {

    userId++;

    if (userId > 10) {
        userId = 1;
    }

    loadUser(userId);

});
