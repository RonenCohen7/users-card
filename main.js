"use strict";

(() => {

    let allUsersCache = [];

    try {

        document.getElementById("getUsers").addEventListener("click", async function () {
            this.textContent = "Click On The User For Mor details ..."


            const allUsers = await getUsersData();
            allUsersCache = allUsers.users;  //save users on memory

            displayData(allUsers.users);


            totalUsers();


        })
    }
    catch (err) {
        alert(err.message)
    }



    async function getUsersData() {
        const url = "https://dummyjson.com/users";
        const response = await fetch(url);
        const userData = await response.json();
        console.log(userData);
        return userData;

    }



    function displayData(userData) {

        const container = document.getElementById("divContainer");
        container.innerHTML = "";




        for (const user of userData) {
            const divCard = document.createElement("div");



            divCard.innerHTML += `
            <div class="CardDiv" onClick="getDetails(${user.id})">
            <strong>First Name: ${user.firstName}</strong><br>
            <strong>Last Name: ${user.lastName}</strong><br><br>
            <span class="icon"></span>
            </div>
        
        `;
            container.appendChild(divCard);
        }

        startIconRotation();

    };



    function startIconRotation() {
        const icons = ["😀", "🍑", "❤️", "🌹", "🌻"];
        const cards = document.querySelectorAll(".CardDiv .icon");

        setInterval(() => {

            cards.forEach((icon) => { icon.textContent = "" });

            const randomCard = cards[Math.floor(Math.random() * cards.length)];

            const randomIcon = icons[Math.floor(Math.random() * icons.length)];

            randomCard.textContent = randomIcon;



        }, 1000);


    }

    window.getDetails = function (id) {
        const user = allUsersCache.find(u => u.id === id);
        if (!user) {
            alert("User Not Found");
            return;
        }


        const detailsDiv = document.getElementById("userDetails")
        detailsDiv.innerHTML = `
            <strong>Name:</strong> ${user.firstName} ${user.lastName}<br>
            <strong>Age:</strong> ${user.age}<br>
            <strong>Phone:</strong> ${user.phone}<br>
            <strong>Role:</strong> ${user.role}<br>
            
        `;

        document.getElementById("userModal").style.display = "block";
    };

    document.addEventListener("DOMContentLoaded", () => {
        const modal = document.getElementById("userModal");
        const closeBtn = document.querySelector(".closeBtn");

        closeBtn.addEventListener("click", () => {
            modal.style.display = "none";
        });
        window.addEventListener("click", (e) => {
            if (e.target === modal) {
                modal.style.display = "none";
            }
        });

    })

    window.totalUsers = function() {
        const countCards = document.getElementById("countCards");
        countCards.innerText = allUsersCache.length;
    }


})();