function showBooks(data, type = "Drama") {
    let dramaBook = document.querySelector(`#Catalog [data-book-type=${type}]`);
    dramaBook.innerHTML = '';
    data.forEach(function (book) {
        dramaBook.innerHTML +=
            `
        <div class="col-lg-3 part slectedCard">
            <div class="item">
                <div class="head">
                    <img src="./SA_images/${book.image}.jpeg" class="img-fluid" alt="">
                </div>
                <div class="body">
                    <h5 class="secondColor my-4">${book.name}</h5>
                    <button
                        class="btn rounded-5 btn position-relative overflow-hidden rounded-5 px-4 py-1 g-btn" onclick="openPopup()"><span
                            class="me-2">Veiw </span><i class="fa-solid fa-folder-open"></i></button>
                </div>
            </div>
        </div>
            `
    })

    return dramaBook;
}

function showWithDuration(item) {
    let removeActive = document.querySelector(`#Catalog .content .row.active, #Catalog .content .row.show`);
    removeActive.classList.remove("active");
    removeActive.classList.remove("show");

    let addActive = document.querySelector(`#Catalog .content .row[data-book-type=${item}]`);
    addActive.classList.add("active");
    setTimeout(function () {
        addActive.classList.add("show")
    }, 0)
}

function openPopup() {
    body.classList.add("overflow-hidden")
    popupEle.classList.add("active");
    setTimeout(function () {
        popupEle.classList.add("show");
    }, 0)
}

function showPopupBooks(type) {
    let catalogButtons = document.querySelectorAll("#Catalog button");
    catalogButtons.forEach(function (key, index) {
        key.addEventListener("click", function () {
            popupBox.innerHTML =
                `
                <div class="content">
                    <div class="row">
                        <div class="col-6">
                            <div class="item w-75 m-auto py-5">
                                <img src="./SA_images/${type[index].image}.jpeg" class="img-fluid" alt="">
                                <button class="btn position-relative rounded-5 g-btn overflow-hidden mt-4" data-reseved="false" onclick="changePopupBtn()"><span class="position-relative z-1">Reserve Now</span></button>
                            </div>
                        </div>
                        <div class="col-6">
                            <div class="item py-5">
                                <h3 class="secondColor">${type[index].name}</h3>
                                <h5 class="mb-4">Harper Lee</h5>
                                <p>${type[index].description}</p>
                                <div class="type d-flex column-gap-3">
                                    <span class="fw-bolder secondColor mb-3">Type:</span>
                                    <span>${type[index].type}</span>
                                </div>
                                <div class="publication d-flex column-gap-3">
                                    <span class="fw-bolder secondColor mb-3">Publication:</span>
                                    <span>${type[index].publication}</span>
                                </div>
                                <div class="price d-flex column-gap-3">
                                    <span class="fw-bolder secondColor mb-3">Price:</span>
                                    <span>${type[index].price} EPG</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                `

        })
    })
}

function changePopupBtn() {
    let resevedBtn = document.querySelector(".popup .box button");
    if (resevedBtn.getAttribute("data-reseved") == "false") {
        console.log("ok")
        resevedBtn.textContent = "Reseved";
        resevedBtn.classList.remove("g-btn");
        resevedBtn.classList.add("resevedBtn");
        resevedBtn.setAttribute("data-reseved", true);
    } else if (resevedBtn.getAttribute("data-reseved") == "true") {
        resevedBtn.innerHTML = `<span class="position-relative z-1">Reserve Now</span>`;
        resevedBtn.classList.remove("resevedBtn");
        resevedBtn.classList.add("g-btn");
        resevedBtn.setAttribute("data-reseved", false);
    }

}

function pushBookRow() {
    bookRow.innerHTML =
        `
        <div class="col-lg-4">
            <div class="item p-3 rounded-2 total">
                <span class="h4">Total Books: </span>
                <span class="h5 fw-bold">${allBooks.length}</span>
            </div>
        </div>
        <div class="col-lg-4">
            <div class="item p-3 rounded-2 available">
                <span class="h4">Available Books: </span>
                <span class="h5 fw-bold">${avaliable}</span>
            </div>
        </div>
        <div class="col-lg-4">
            <div class="item p-3 rounded-2 borrowed">
                <span class="h4">Borrowed Books: </span>
                <span class="h5 fw-bold">${borrow}</span>
            </div>
        </div>
    `
}

function changeBtn(btn, statueText, btnText, oldBg, modernBg, oldClass, modernClass, boolean) {
    let status = btn?.parentElement.previousElementSibling.firstChild;
    btn.textContent = btnText;
    btn.classList.remove(oldBg);
    btn.classList.add(modernBg);
    status.textContent = statueText;
    status.classList.remove(oldClass);
    status.classList.add(modernClass);
    btn.setAttribute("data-boolean", boolean)
}
