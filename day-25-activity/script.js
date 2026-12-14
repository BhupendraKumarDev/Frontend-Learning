
const loadBtn = document.getElementById("loadBtn");


loadBtn.addEventListener("click", function () {

    // Send Fetch request to API
    fetch("https://jsonplaceholder.typicode.com/users/1")

        // Convert response into JSON object
        .then(response => response.json())

        // Get user data
        .then(data => {

            // Display Name and Email
            document.getElementById("name").innerText = data.name;
            document.getElementById("email").innerText = data.email;

        })

        // Handle errors
        .catch(error => {
            console.log("Error:", error);
            alert("Failed to load user!");
        });
});

