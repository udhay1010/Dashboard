
const message = document.getElementById("msg");
const datetime = document.getElementById("datetime");

function updateDateTime() {
    const now = new Date();
    const hour = now.getHours();

    if (hour < 12) {
        message.innerHTML = "<strong>Good morning!</strong>";
    } else if (hour < 17) {
        message.innerHTML = "<strong>Good afternoon!</strong>";
    } else {
        message.innerHTML = "<strong>Good evening!</strong>";
    }

    datetime.innerText = now.toLocaleString("en-IN", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });
}



if (message && datetime) {
    updateDateTime();
    setInterval(updateDateTime, 1000);
}

var ul = document.getElementById("list-container");
var input = document.getElementById("input");
function add() {
    if (!ul || !input || input.value.trim() === "") {
        return;
    }

    var listitem = document.createElement("li");
    listitem.innerHTML = input.value.trim() + "<button class='btn btn-sm btn-success ms-2 mb-2' onclick='deleteItem(event)'>Completed</button>"
    ul.append(listitem);
    input.value = "";
}



function deleteItem(event) {
    alert("Congratulations, completed your task!");
    event.target.parentElement.remove();
}

var mycontent = document.getElementById("myContent");
var toggleContentButton = document.getElementById("toggleContentButton");

if (mycontent && toggleContentButton) {
    mycontent.addEventListener("shown.bs.collapse", function () {
        toggleContentButton.innerText = "Hide";
    });

    mycontent.addEventListener("hidden.bs.collapse", function () {
        toggleContentButton.innerText = "Show";
    });
}



var themeToggle = document.getElementById("themeToggle");
var themeIcon = document.getElementById("themeIcon");

if (themeToggle && themeIcon) {
    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            themeIcon.className = "bi bi-sun-fill fs-4";
        } else {
            themeIcon.className = "bi bi-moon-stars-fill fs-4";
        }
    });
}
