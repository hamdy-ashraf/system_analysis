let navLinks = document.querySelectorAll("#Catalog .nav-link"),
    popupEle = document.querySelector(".popup"),
    popupBox = popupEle.querySelector(".box"),
    borrow = 0,
    avaliable = allBooks.length,
    bookRow = document.querySelector("#Book .row"),
    tbody = document.querySelector("#Book tbody"),
    body = document.querySelector("body"),
    searchInput = document.querySelector("#Catalog input"),
    searchIcon = document.querySelector("#Catalog i.reset");

showBooks(drama);
showPopupBooks(drama);

navLinks.forEach(function (navLink) {
    navLink.addEventListener("click", function () {
        let activeLink = document.querySelector("#Catalog .nav-link.active"),
            booksRow = document.querySelectorAll("#Catalog .content .row"),
            bookType = navLink.getAttribute("book-type");
        activeLink.classList.remove("active");
        navLink.classList.add("active");

        booksRow.forEach(function (row) {
            row.innerHTML = ''
        })

        if (bookType == 'Drama') {
            showBooks(drama);
            showWithDuration("Drama");
            showPopupBooks(drama)
        } else if (bookType == 'Fantasy') {
            showBooks(fantasy, "Fantasy");
            showWithDuration("Fantasy");
            showPopupBooks(fantasy);
        } else if (bookType == 'Comedy') {
            showBooks(comedy, "Comedy");
            showWithDuration("Comedy")
            showPopupBooks(comedy)
        } else if (bookType == 'Science') {
            showBooks(science, "Science");
            showWithDuration("Science")
            showPopupBooks(science)
        }
    })
})

popupEle.addEventListener("click", function () {
    popupEle.classList.remove("show");

    setTimeout(function () {
        popupEle.classList.remove("active");
        body.classList.remove("overflow-hidden")
    }, 1000)
})

popupBox.addEventListener("click", function (e) {
    e.stopPropagation();
})

allBooks.forEach(function (book) {
    tbody.innerHTML +=
        `
        <tr>
            <th>${book.id}</th>
            <td>${book.name}</td>
            <td>${book.author}</td>
            <td>${book.type}</td>
            <td class="statu"><span class="availableBtn">Available</span></td>
            <td>
                <button class="btn secondBg text-light" data-boolean=true>Borrow</button>
            </td>
        </tr>
    `
})

let tableBtns = tbody.querySelectorAll("button");

tableBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
        let status = btn.parentElement.previousElementSibling.firstChild;

        if (btn.getAttribute("data-boolean") == "true") {
            changeBtn(btn, "Borrowed", "Return", "secondColor", "bg-danger", "availableBtn", "returnBtn", false)
            borrow++;
            avaliable--;
        } else if (btn.getAttribute("data-boolean") == "false") {
            changeBtn(btn, "Available", "Borrow", "bg-danger", "secondColor", "returnBtn", "availableBtn", true)
            borrow--;
            avaliable++;
        }

        pushBookRow();
    })
})

pushBookRow();

searchInput.addEventListener("keyup", function(){
    let bookType = drama.filter((type) => type.name.toLocaleLowerCase().includes(this.value.toLocaleLowerCase()));
        showBooks(bookType);
    if(this.value) {
        searchIcon.classList.remove("d-none");
    } else {
        searchIcon.classList.add("d-none");
    }
})

searchIcon.addEventListener("click", function(){
    console.log("ok")
    searchInput.value = "";
    showBooks(drama);
    searchIcon.classList.add("d-none");
})
