const searchInput = document.getElementById("searchInput");
const list = document.getElementById("list");
const addBtn = document.getElementById("addBtn");
const nameInput = document.getElementById("nameInput");
const phoneInput = document.getElementById("phoneInput");
const loaderBlock = document.querySelector(".loader-block")



async function getData() {
    loaderBlock.style.display = 'flex'
    try {
        let res = await fetch("http://68ce76bd6dc3f350777f0d96.mockapi.io/contacts/users")
        let data = await res.json()
        domData(data)


        searchInput.addEventListener("input", (e) => {
            e.preventDefault()
            let filterData = data.filter((item) => item.name.toLowerCase().trim().includes(searchInput.value.trim().toLowerCase()))
            if (filterData.length === 0) {
                list.innerHTML = `<h1 style="text-align:center;">User not found</h1>`
            } else {
                domData(filterData)
            }
        })
    } catch (error) {
        console.log(error);
    } finally {
        loaderBlock.style.display = 'none'
    }
}
getData()


function domData(data) {
    list.innerHTML = ""
    data.map((obj) => {
        list.innerHTML += `
        <li class="contact-item">
            <div class="contact-info">
            <div class="avatar">${obj.name.slice(0, 1).toUpperCase()}</div>
            <div class="text-info">
                <h2>${obj.name}</h2>
                <p>${obj.number}</p>
            </div>
            </div>
            <div class="actions">
            <i onclick="editData(${obj.id})"  class="fa-solid fa-pen-to-square edit"></i>
            <i onclick="deleteData(${obj.id})" class="fa-solid fa-trash delete"></i> 
            </div>
        </li>
        `;
    });
}


function deleteData(id) {
    fetch(`https://68ce76bd6dc3f350777f0d96.mockapi.io/contacts/users/${id}`, {
        method: 'DELETE'
    }).then((res) => {
        if (res.ok == true) {
            alert("user successfully deleted")
            getData()
        }
    })
}


async function editData(id) {
    let newName = prompt("new name kiriting")
    let newNumber = prompt("new number kiriting")
    try {
        let res = await fetch(`https://68ce76bd6dc3f350777f0d96.mockapi.io/contacts/users/${id}`, {
            method: 'PUT',
            headers: {
                "Content-type": 'application/json'
            },
            body: JSON.stringify({
                name: newName,
                number: newNumber
            })
        })
        if (res.ok === true) {
            alert("successfully edited")
            getData()
        }
    } catch (error) {
        console.log(error);

    }
}

async function postData() {
    try {
        if (nameInput.value !== "" && phoneInput.value !== "") {
            let res = await fetch(`http://68ce76bd6dc3f350777f0d96.mockapi.io/contacts/users`, {
                method: 'POST',
                headers: {
                    "Content-type": 'application/json'
                },
                body: JSON.stringify({
                    name: nameInput.value,
                    number: phoneInput.value
                })
            })
            if (res.ok === true) {
                alert("successfully posted")
                getData()
                nameInput.value = ""
                phoneInput.value = ""
            }
        } else {
            alert("Iltimos maydonlarni toldiring")
        }
    } catch (error) {
        console.log(error);
    }
}