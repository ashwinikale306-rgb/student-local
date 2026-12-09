const cl = console.log;

const stdForm = document.getElementById('stdForm');
const stdContainer = document.getElementById('stdContainer');

const fnameControl = document.getElementById('fname');
const lnameControl = document.getElementById('lname');
const emailControl = document.getElementById('email');
const contactControl = document.getElementById('contact');
const ageControl = document.getElementById('age');
const genderControl = document.getElementById('gender');
const bGroupControl = document.getElementById('bGroup');

let stdArr = [];
let update_Id = null;

// GET DATA FROM LOCAL STORAGE

if (localStorage.getItem('stdArr')) {
    stdArr = JSON.parse(localStorage.getItem('stdArr'));
}

//Read function


function createTable(arr) {

    let result = '';

    arr.forEach((ele, i) => {

        result += `
            <tr>
                <td>${i + 1}</td>
                <td>${ele.fname}</td>
                <td>${ele.lname}</td>
                <td>${ele.email}</td>
                <td>${ele.contact}</td>
                <td>${ele.age}</td>
                <td>${ele.gender}</td>
                <td>${ele.bGroup}</td>
                <td>
                    <button class="btn btn-primary btn-sm"
                    onclick="onEdit(this)" data-id="${ele.id}">
                    Edit
                    </button>

                    <button class="btn btn-danger btn-sm"
                    onclick="onDelete(this)" data-id="${ele.id}">
                    Delete
                    </button>
                </td>
            </tr>
        `;
    });

    stdContainer.innerHTML = result;
}
createTable(stdArr);
//create function
function onSubmit(e){

    e.preventDefault();

    let stdObj = {

        fname: fnameControl.value,
        lname: lnameControl.value,
        email: emailControl.value,
        contact: contactControl.value,
        age: ageControl.value,
        gender: genderControl.value,
        bGroup: bGroupControl.value
    };

    if (update_Id) {

        let getIndex = stdArr.findIndex(ele => ele.id == update_Id);

        stdArr[getIndex] = {
            ...stdObj,
            id: update_Id
        };

        update_Id = null;

    } else {

        stdObj.id = Date.now();

        stdArr.push(stdObj);
        
    }

    localStorage.setItem('stdArr', JSON.stringify(stdArr));
        
     createTable(stdArr);
        
    stdForm.reset();

};

function onEdit(ele) {

    let getId = ele.getAttribute('data-id');

    update_Id = getId;

    let editObj = stdArr.find(ele => ele.id === getId);

    fnameControl.value = editObj.fname;
    lnameControl.value = editObj.lname;
    emailControl.value = editObj.email;
    contactControl.value = editObj.contact;
    ageControl.value = editObj.age;
    genderControl.value = editObj.gender;
    bGroupControl.value = editObj.bGroup;

}
// DELETE FUNCTION

function onDelete(ele) {

    let getId = ele.getAttribute('data-id');

    let removeIndex = stdArr.findIndex(ele => ele.id == getId);

    if (removeIndex !== -1) {

        stdArr.splice(removeIndex, 1);

        localStorage.setItem('stdArr', JSON.stringify(stdArr));

        createTable(stdArr);
    }
}
stdForm.addEventListener('submit', onSubmit)