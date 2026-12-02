
let booking = {
    customer: {
        name: ""
    },
    movie: {
        name: "",
        ticketPrice: 0
    },

    ticket: {
        type: "",
        count: 1,
        extraPrice: 0
    },

    show: {
        time: ""
    },

    payment: {
        totalAmount: 0,
        status: "Pending"
    }
};

function bookTicket() {
    let name = document.getElementById("customer").value.trim();
    let movieSelect = document.getElementById("movie");
    let type = document.getElementById("ticketType").value;
    let count = Number(document.getElementById("tickets").value);
    let time = document.getElementById("showTime").value;

    if (name === "") {
        alert("Please enter customer name");
        return;
    }

    if (!Number.isInteger(count) || count < 1 || count > 10) {
        alert("Enter tickets between 1 and 10");
        return;
    }

    let moviePrice = Number(movieSelect.value);
    let movieName =
        movieSelect.options[movieSelect.selectedIndex].text.split(" - ")[0];

    let extraPrice = 0;

    if (type === "Premium") {
        extraPrice = 100;
    } else if (type === "VIP") {
        extraPrice = 200;
    }

    booking.customer.name = name;

    booking.movie.name = movieName;
    booking.movie.ticketPrice = moviePrice;

    booking.ticket.type = type;
    booking.ticket.count = count;
    booking.ticket.extraPrice = extraPrice;

    booking.show.time = time;

    booking.payment.totalAmount =
        (moviePrice + extraPrice) * count;

    document.getElementById("output").innerHTML = `
        <div class="ticket">
            <h2>🎟️ Booking Confirmation</h2>

            <p>Customer: ${booking.customer.name}</p>
            <p>Movie: ${booking.movie.name}</p>
            <p>Ticket Type: ${booking.ticket.type}</p>
            <p>Tickets: ${booking.ticket.count}</p>
            <p>Show Time: ${booking.show.time}</p>
            <p>Price Per Ticket: ₹${
                booking.movie.ticketPrice + booking.ticket.extraPrice
            }</p>

            <p class="total">
                Total: ₹${booking.payment.totalAmount}
            </p>

            <p>Payment Status: ${booking.payment.status}</p>

            <h3>Nested Booking Object</h3>
            <pre>${JSON.stringify(booking, null, 4)}</pre>
        </div>
    `;
}
