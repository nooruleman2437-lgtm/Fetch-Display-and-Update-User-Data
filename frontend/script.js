// Backend API URL

const API_URL = "http://localhost:5000/api/users";


// Get HTML Elements

const loading = document.getElementById("loading");

const userData = document.getElementById("userData");

const errorMessage = document.getElementById("errorMessage");

const successMessage = document.getElementById("successMessage");

const updateForm = document.getElementById("updateForm");

const userIdInput = document.getElementById("userId");

const newNameInput = document.getElementById("newName");


// Function to Fetch User Data

async function fetchUser(userId) {

    loading.classList.remove("d-none");

    userData.classList.add("d-none");

    errorMessage.classList.add("d-none");

    successMessage.classList.add("d-none");

    try {

        // Send GET Request

        const response = await fetch(`${API_URL}/${userId}`);

        const data = await response.json();

        if (!response.ok) {

            throw new Error(data.message || "Failed to fetch user");

        }

        // Display User Information

        document.getElementById("displayId").textContent = data._id;

        document.getElementById("userName").textContent = data.name;

        document.getElementById("userEmail").textContent = data.email;

        // Show User Data

        userData.classList.remove("d-none");

    }

    catch (error) {

        errorMessage.textContent = "Error: " + error.message;

        errorMessage.classList.remove("d-none");

    }

    finally {

        loading.classList.add("d-none");

    }

}


// Load User Button

document.getElementById("loadButton").addEventListener("click", function () {

    const userId = userIdInput.value.trim();

    if (userId === "") {

        errorMessage.textContent = "Please enter User ID";

        errorMessage.classList.remove("d-none");

        return;

    }

    fetchUser(userId);

});


// Update User Name

updateForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const userId = userIdInput.value.trim();

    const newName = newNameInput.value.trim();

    successMessage.classList.add("d-none");

    errorMessage.classList.add("d-none");

    if (userId === "" || newName === "") {

        errorMessage.textContent = "Please enter User ID and New Name";

        errorMessage.classList.remove("d-none");

        return;

    }

    try {

        // Send PUT Request

        const response = await fetch(`${API_URL}/${userId}`, {

            method: "PUT",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                name: newName

            })

        });

        const data = await response.json();

        if (!response.ok) {

            throw new Error(data.message || "Failed to update user");

        }

        // Display Success Message

        successMessage.textContent = data.message;

        successMessage.classList.remove("d-none");

        // Fetch Updated User Again

        await fetchUser(userId);

        // Clear New Name Input

        newNameInput.value = "";

    }

    catch (error) {

        errorMessage.textContent = "Error: " + error.message;

        errorMessage.classList.remove("d-none");

    }

});