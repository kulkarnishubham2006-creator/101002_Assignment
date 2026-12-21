let total = 0;

function addBook() {

    let id = document.getElementById("bookId").value;
    let name = document.getElementById("bookName").value;
    let author = document.getElementById("author").value;
    let type = document.getElementById("type").value;
    let price = Number(document.getElementById("price").value);

    if (id === "" || name === "" || author === "" ||
        type === "" || price <= 0) {
        alert("Please fill all details");
        return;
    }

    let table = document.getElementById("bookTable");

    let row = table.insertRow();

    row.insertCell(0).textContent = id;
    row.insertCell(1).textContent = name;
    row.insertCell(2).textContent = author;
    row.insertCell(3).textContent = type;
    row.insertCell(4).textContent = price;

    total = total + price;

    document.getElementById("total").textContent = total;

    alert("Book added successfully!");
}