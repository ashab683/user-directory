const loadBtn = document.getElementById("loadBtn");
const message = document.getElementById("message");
const userContainer = document.getElementById("userContainer");

loadBtn.addEventListener("click", () => {
    message.textContent = "Loading users...";
    userContainer.innerHTML = "";

    getUsers();
});


async function getUsers() {

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        const data = await response.json();

        message.textContent = "";

        data.forEach(user => {

            const userCard = document.createElement("div");

            const heading = document.createElement("h3");
            heading.textContent = user.name;

            const email = document.createElement("p");
            email.textContent = user.email;

            const company = document.createElement("p");
            company.textContent = user.company.name;
            const phone = document.createElement('p')
            phone.textContent = user.phone
            const city = document.createElement("p");
city.textContent = user.address.city;

            userCard.append(heading, email, company,phone,city);
            userContainer.append(userCard);

        });

    } catch (error) {

        console.error(error);
        message.textContent = "Something went wrong: " + error.message;

    }

}