let foods = [

    {
        name: "Biryani",
        category: "lunch",
        description: "Famous Chicken Biryani",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThmjcBShpoPNLoXQivjctXDG72BsewUZzR7pkECtuYWw&s=10",
        price: "Rs. 250"
    },

    {
        name: "Karahi",
        category: "dinner",
        description: "Spicy Chicken Karahi",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQK_CWymrx5OATYVwPAqQH-0SOgRkQ3jMXDgwpzusNBpg&s=10",
        price: "Rs. 400"
    },

    {
        name: "Chicken Handi",
        category: "dinner",
        description: "Creamy Chicken Handi",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCmdmxtzVQb70xNY3DOkQ76CG-_9EHjBwxI1txk-tyzQ&s=10",
        price: "Rs. 450"
    },

    {
        name: "Nihari",
        category: "lunch",
        description: "Traditional Beef Nihari",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUx4TkXyGys6yBWQABAJ_J0st228sFc24N5Ed4WXlq3g&s=10",
        price: "Rs. 480"
    },

    {
        name: "Haleem",
        category: "lunch",
        description: "Delicious Haleem",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4ucL7rm4kDo-E5z4MSMydT-GE6gUeiHFZkGEF61ZV5A&s=10",
        price: "Rs. 150"
    },

    {
        name: "Pizza",
        category: "dinner",
        description: "Cheesy Pizza",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIans-rhbFCtNt3heiNUk2LZ9RXIqSzgRTX__GJsTGOA&s=10",
        price: "Rs. 1000"
    },

    {
        name: "Zinger Burger",
        category: "lunch",
        description: "Crispy Zinger Burger",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGnTom_DXTAdVW_DYVEogRQ7squns6R7Zr0WsYEXp8mw&s",
        price: "Rs. 350"
    },

    {
        name: "BBQ Tikka",
        category: "dinner",
        description: "Smoky BBQ Tikka",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT71Ljg2ASrB6Am6hVUh-5kcAVnFN6X97xg7AcpOC9Xgg&s=10",
        price: "Rs. 480"
    },

    {
        name: "Club Sandwich",
        category: "lunch",
        description: "Fresh Club Sandwich",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7DG_vvNdBzpv1i7NyRR0w5_WR00mR2rY8VP06rKSiwQ&s=10",
        price: "Rs. 440"
    },

    {
        name: "Lassi",
        category: "drinks",
        description: "Mashoor Lassi",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOTPFK_W1xHMRtOnQ9mc49jF3Iq0TBVjXkKJQ4BfPOQA&s=10",
        price: "Rs. 140"
    },

    {
        name: "Cold Drink",
        category: "drinks",
        description: "Chilled Soft Drink",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNGRmz1jDa0LReDrbp3B4koKrz3iNxoCu6A-azmTiIcg&s=10",
        price: "Rs. 120"
    },

    {
        name: "Tea",
        category: "drinks",
        description: "Hot Tea",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxfIQ5hczgoYOeJOMfZChzaFW75Y3ICZqfvj8TlGzuYw&s=10",
        price: "Rs. 80"
    },

    {
        name: "Coffee",
        category: "drinks",
        description: "Fresh Coffee",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9BWsHzKWXY3orjOriG-fEK5zNHO5nvvAX-j72BuCXGg&s=10",
        price: "Rs. 200"
    },

    {
        name: "Fresh Juice",
        category: "drinks",
        description: "Healthy Fruit Juice",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1qEUdL-hkdrt8qPZvbzvBGfCRSwJ1ynAGNYfRS5mV3A&s=10",
        price: "Rs. 250"
    }

];

let cards = document.getElementById("cards");
let search = document.getElementById("search");

function display(data) {

    cards.innerHTML = "";

    data.forEach(function (item) {

        cards.innerHTML += `
        <div class="card">

            <div class="image">
                <img src="${item.image}" alt="${item.name}" width="100%" height="160px">
            </div>

            <div class="info">
                <h2>${item.name}</h2>
                <p>${item.description}</p>
                 <h3>${item.price}</h3>
            </div>

            

        </div>
        `;

    });

}

display(foods);

function showCategory(category) {

    if (category === "all") {
        display(foods);
    } else {

        let filtered = foods.filter(function (item) {
            return item.category === category;
        });

        display(filtered);
    }

}

function searchFood() {

    let value = search.value.toLowerCase();

    let filtered = foods.filter(function (item) {

        return item.name.toLowerCase().includes(value);

    });

    display(filtered);

}