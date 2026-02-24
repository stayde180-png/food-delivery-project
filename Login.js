 function Login(event) {
        event.preventDefault();

        let username = document.getElementById("user").value;
        let password = document.getElementById("pass").value;

        let correctUser = "Shubham";     
        let correctPassword = "12345"; 

        let error = document.getElementById("error");
        error.style.display = "none";

        if (username !== correctUser) {
            error.innerText = "❌ Wrong Username";
            error.style.display = "block";
            return;
        }

        if (password !== correctPassword) {
            error.innerText = "❌ Wrong Password";
            error.style.display = "block";
            return;
        }

        document.getElementById("loader").style.display = "block";

        setTimeout(() => {
            document.getElementById("loader").style.display = "none";
            document.getElementById("message").style.display = "block";

            window.location.href = "./index.html";

        }, 5000);
    }
    let cart = [];

function addToCart(itemName, price) {
    cart.push({
        name: itemName,
        price: price
    });

    alert(itemName + " added to cart 🛒");
    console.log(cart);
}