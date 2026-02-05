// ! start ligte mood && dark mood
const mood = document.getElementById("mood");
const checkbox = document.querySelector('#checkbox');
// Function to save the checkbox state && Handle Change mood; 
function saveCheckboxState() {
    localStorage.setItem('checkboxState', JSON.stringify(checkbox.checked));
    
    // fir for change mood
    ChangeMood();
}
// Function saved to load the checkbox state
function loadCheckboxState() { 
     // catch the value from localStorage
    const storedValue = localStorage.getItem('checkboxState');

    // Check if a value checkbox state && Handle it
    if (storedValue === 'true') {
        checkbox.checked = true;
        mood.classList.add("dark-mood");
        mood.classList.remove("ligte-mood")

    } else if(storedValue === 'false'){
        checkbox.checked = false;
        mood.classList.remove("dark-mood");
        mood.classList.add("ligte-mood")
    }
    // If no value is stored yet, the default state (usually unchecked) is kept
};
// function to chaged mood
function ChangeMood(){
    if(checkbox.checked){
        mood.classList.replace("ligte-mood","dark-mood");
    }else{
        mood.classList.replace("dark-mood","ligte-mood");
    }
};
// On click BTN mood
checkbox.addEventListener('change', saveCheckboxState);
// fir function  to load the state when the page finishes loading
loadCheckboxState();
// ! end ligte mood && dark mood



// ? start crad script
// ~ start selected all inputs

const prudactName = document.getElementById("name");
const prudactPrice = document.getElementById("price");
const prudactType = document.getElementById("type");
const prudactDescription = document.getElementById("description");
const prudactImage = document.getElementById("image");
const prudactsCount = document.getElementById("count");
const divCount = document.getElementById("div-count")


// start selected alerts for validat
let nameAlert = document.getElementById("nameAlert");
let priceAlert = document.getElementById("priceAlert");
let typeAlert = document.getElementById("typeAlert");
let descriptionAlert = document.getElementById("descriptionAlert");
// end selected alerts for validat

// ~ end selected all inputs

// ^start selected buttons from inputs div
const addBtn = document.getElementById("add");
// ^ end selected buttons from inputs div

// & start selected search input && search button
const searchInput = document.getElementById("search");
const searchBtn = document.getElementById("search-btn");
// & end selected search input && search button 

// start selected tbody for add row data
const tbody = document.getElementById("tbody");
// end selected tbody for add row data

// ! start button add && update status 
let btnAddStatus = "add"
// ! end button add && update status 

// ^ start get index for update
let index ;
// ^ emd get index for update

//~ array have all prudacts as object
let prudactsList ;

//^ Start Check AS storage get Data or not
if(localStorage.prudacts != null){
    prudactsList = JSON.parse(localStorage.prudacts)
}else{
    prudactsList = []
}

//^end Check AS storage get Data or not 

// ?start add event onclick
addBtn.onclick = async () => {
    
    if(btnAddStatus == "add"){
        await newPrudact();
        creatNewRow();
    }else{
        console.log(index)
        // prudactsList[index] = 
        await handleUpdateClicked(index)
        creatNewRow()
    }

    saveDataAtStorage();
    addBtn.innerText = "add prudact";
    btnAddStatus = "add"
    cleareInputs();
    cleareInputsIsValid();
};
creatNewRow();
// ?end add event onclick

//! start function change Image url   NEEEEEEEEEEEEEEEEEEW
function convertImage(file){
    return new Promise((resolve,reject)=>{
        let reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.error = (error) => reject(error);
        reader.readAsDataURL(file);
    })
};
//!end function change Image url

//*start function creat new prudact 
async function newPrudact(){
    if(prudactsCount.value == ''){
        prudactsCount.value =1
    }else{
        prudactsCount.value
    };
    if(checkValidateName() && checkValidatePrice() && checkValidateType() && checkValidatedescription()){
        let imageUrl = "";
        if(prudactImage.files[0]){
            imageUrl = await convertImage(prudactImage.files[0])
        };
        const newPrudact = {
            name:prudactName.value,
            price:prudactPrice.value,
            type:prudactType.value,
            description:prudactDescription.value,
            image:imageUrl,
            count:prudactsCount.value,
        };
        prudactsList.push(newPrudact);
    }else{
        Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Something went wrong!",
        footer: '<a href="#">Why do I have this issue?</a>'
});
    }
}
//*end function creat new prudact 

// ?start function Cleare Inputs Data
function cleareInputs(){
    prudactName.value  = '';
    prudactPrice.value = '';
    prudactType.value = '';
    prudactDescription.value = '';
    prudactImage.value = '';
    prudactsCount.value = '';
};
// ?end function Cleare Data 

// & start Creat New prudact at html
function creatNewRow(){
    let tableBox = '';
    for(let i = 0 ; i < prudactsList.length ; i++){
        tableBox += `
            <tr class="row justify-content-center">
                <td class=" pt-5 col-sm-6 col-md-1">${i+1}</td>
                <td class=" pt-5 col-sm-6 col-md-1">${ prudactsList[i].count}</td>
                <td class=" pt-5 col-sm-6 col-md-1">${prudactsList[i].name}</td>
                <td class=" pt-5 col-sm-6 col-md-1">${prudactsList[i].price}</td>
                <td class=" pt-5 col-sm-6 col-md-2">${prudactsList[i].type}</td>
                <td class=" pt-5 col-sm-6 col-md-2">${prudactsList[i].description}</td>
                <td class="col-sm-6 col-md-2">
                    <img src='${prudactsList[i].image}' class="w-100"></img>
                </td>
                <td class="col-sm-6 col-md-1 pt-5">
                    <button type="button" class="btn delet-btn btn-danger " onclick="deletAlert(${i})">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </td>
                <td class="col-sm-6 col-md-1 pt-5">
                    <button type="button" class="btn update-btn btn-primary" onclick="updatePrudct(${i})">
                        <i class="fa-solid fa-pen"></i>
                    </button>
                </td>
            </tr>
        `
    };
    tbody.innerHTML = tableBox;
};
// & end Creat New prudact at html 
// ~ start save Data At local Storage
function saveDataAtStorage(){
    localStorage.setItem("prudacts",JSON.stringify(prudactsList))
};
// ~ end save Data At local Storage

// ^ start delete prudact
function deletePrudact(i){
    prudactsList.splice(i,1);
    saveDataAtStorage();
    creatNewRow();
};
// ^ end delete prudact
// !start Alerts functions
// ^ start delet Alert Function
function deletAlert(i){
    Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!"
    }).then((result) => {
    if (result.isConfirmed) {
        Swal.fire({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success"
        });
        deletePrudact(i);
    }
    });
}
// ^ end delet Alert Function
// !end Alerts functions 

// * start update prudact
function updatePrudct(i){
    prudactName.value  = prudactsList[i].name;
    prudactPrice.value = prudactsList[i].price;
    prudactType.value = prudactsList[i].type;
    prudactDescription.value = prudactsList[i].description;
    prudactsList[i].image = prudactsList[i].image;
    prudactsCount.value = prudactsList[i].count;
    addBtn.innerText = "update";
    btnAddStatus = "update";
    index = i;
    scrollTo(
        {
            top: 0,
            behavior: "smooth"
        }
    );
};

// handel on updet BTN clicked
async function handleUpdateClicked(i){
    prudactsList[i].name = prudactName.value;
    prudactsList[i].price = prudactPrice.value;
    prudactsList[i].type = prudactType.value;
    prudactsList[i].description = prudactDescription.value;
    prudactsList[i].count = prudactsCount.value;
    if(prudactImage.files[0]){
        let imageUrl = "";
        imageUrl = await convertImage(prudactImage.files[0]);
        prudactsList[i].image = imageUrl;
    }else{
        prudactsList[i].image = prudactsList[i].image
    };
    // if(prudactImage.files[0]){
    //    

}

// * end update prudact

// & start search function

// search BTN ON INPUT 
searchInput.addEventListener("input",search);


function search(){
    searchValue = searchInput.value;
    let tableBox = '';
    for(i = 0 ; i < prudactsList.length ;i++){
        if(prudactsList[i].name.toLowerCase().includes(searchValue.toLowerCase())){
            tableBox += `
            <tr class="row justify-content-center">
                <td class=" pt-5 col-sm-6 col-md-1">${i+1}</td>
                <td class=" pt-5 col-sm-6 col-md-2">${prudactsList[i].name}</td>
                <td class=" pt-5 col-sm-6 col-md-1">${prudactsList[i].price}</td>
                <td class=" pt-5 col-sm-6 col-md-2">${prudactsList[i].type}</td>
                <td class=" pt-5 col-sm-6 col-md-2">${prudactsList[i].description}</td>
                <td class="col-sm-6 col-md-2">
                    <img src='${prudactsList[i].image}' class="w-100"></img>
                </td>
                <td class="col-sm-6 col-md-1 pt-5">
                    <button type="button" class="btn delet-btn btn-danger " onclick="deletAlert(${i})">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </td>
                <td class="col-sm-6 col-md-1 pt-5">
                    <button type="button" class="btn update-btn btn-primary" onclick="updatePrudct(${i})">
                        <i class="fa-solid fa-pen"></i>
                    </button>
                </td>
            </tr>
        `
        }
    }
    tbody.innerHTML = tableBox;
};
// & end search function 


// ! start check if AS vlidation 
// start check validat name function

function checkValidateName(){
    let regex = /^[A-Z][a-z]{3,8}$/;
    let nameInput = prudactName.value;
    if(regex.test(nameInput)){
        prudactName.classList.remove("is-invalid");
        prudactName.classList.add("is-valid");
        nameAlert.classList.add("d-none");
        return true
    }else{
        prudactName.classList.remove("is-valid");
        prudactName.classList.add("is-invalid");
        nameAlert.classList.remove("d-none") ;
        return false
    }
};
prudactName.addEventListener("input",checkValidateName);

// end check validat name function

// start check validat pricefunction

function checkValidatePrice(){
    let regex = /^(1000|[1-9]\d{3,3}|1\d{4}|20000)$/;
    let priceInput = prudactPrice.value;
    if(regex.test(priceInput)){
        prudactPrice.classList.remove("is-invalid");
        prudactPrice.classList.add("is-valid");
        priceAlert.classList.add("d-none");
        return true
    }else{
        prudactPrice.classList.remove("is-valid");
        prudactPrice.classList.add("is-invalid");
        priceAlert.classList.remove("d-none") ;
        return false
    }
};
prudactPrice.addEventListener("input",checkValidatePrice);

// end check validat price function

// start check validat type pricefunction

function checkValidateType(){
    let regex = /^(Phone|phone|screen|Screen|watch|Watch)$/;
    let typeInput = prudactType.value;
    if(regex.test(typeInput)){
        prudactType.classList.remove("is-invalid");
        prudactType.classList.add("is-valid");
        typeAlert.classList.add("d-none");
        return true
    }else{
        prudactType.classList.remove("is-valid");
        prudactType.classList.add("is-invalid");
        typeAlert.classList.remove("d-none") ;
        return false
    }
};
prudactType.addEventListener("input",checkValidateType);

// end check validat type function
// start check validat type pricefunction

function checkValidatedescription(){
    let regex = /^.{1,500}$/;
    let descriptionInput = prudactDescription.value;
    if(regex.test(descriptionInput)){
        prudactDescription.classList.remove("is-invalid");
        prudactDescription.classList.add("is-valid");
        descriptionAlert.classList.add("d-none");
        return true
    }else{
        prudactDescription.classList.remove("is-valid");
        prudactDescription.classList.add("is-invalid");
        descriptionAlert.classList.remove("d-none") ;
        return false
    }
};
prudactDescription.addEventListener("input",checkValidatedescription);

// end check validat type function

// & start claar inputs from Isvalid marks
function cleareInputsIsValid(){
    prudactName.classList.remove("is-valid");
    prudactPrice.classList.remove("is-valid");
    prudactType.classList.remove("is-valid");
    prudactDescription.classList.remove("is-valid");
};
// & end claar inputs from Isvalidat marks




// ! end check if AS vlidation 

// ? end crad script