


//create section 
    const section = document.createElement("section")
    section.className = "container" 


    const div = document.createElement("div")
    div.className = "div"
    section.appendChild(div)
    //Heading 
    const header = document.createElement("div")
    header.className = "Header"
    const h1 = document.createElement("h1")
    h1.innerText=  "Register Here"
    header.appendChild(h1)
    div.appendChild(header)

//form 
    const form = document.createElement("form")
    form.setAttribute("action","")
    form.className = "form"
    form.id = "form"

// ---username---
    const username = document.createElement("div")
    username.className = "field"

    const userlabel = document.createElement("label")
    userlabel.innerText = "UserName"

    const userinput = document.createElement("input")
    userinput.type = "text"
    userinput.placeholder = "Ravi"
    userinput.id = "uname"

    const usersuccess = document.createElement("i")
    usersuccess.className = "fa-solid fa-circle-check success"

    const usererror = document.createElement("i")
    usererror.className = "fa-solid fa-circle-exclamation error"

    const usersmall = document.createElement("small")
    usersmall.innerText = "Error Message"

    username.appendChild(userlabel)
    username.appendChild(userinput)
    username.appendChild(usersuccess)
    username.appendChild(usererror)
    username.appendChild(usersmall)

    form.appendChild(username)


// ---userEmail----
    const useremail = document.createElement("div")
    useremail.className = "field"

    const emaillabel = document.createElement("label")
    emaillabel.innerText = "Email"

    const emailinput = document.createElement("input")
    emailinput.type = "text"
    emailinput.placeholder = "Ravi@gmail.com"
    emailinput.id = "email"

    const emailsuccess = document.createElement("i")
    emailsuccess.className = "fa-solid fa-circle-check success"

    const emailerror = document.createElement("i")
    emailerror.className = "fa-solid fa-circle-exclamation error"

    const emailsmall = document.createElement("small")
    emailsmall.innerText = "Error Message"

    useremail.appendChild(emaillabel)
    useremail.appendChild(emailinput)
    useremail.appendChild(emailsuccess)
    useremail.appendChild(emailerror)
    useremail.appendChild(emailsmall)

    form.appendChild(useremail)

// --- password---
    const userpassword = document.createElement("div")
    userpassword.className = "field"

    const passwordlabel = document.createElement("label")
    passwordlabel.innerText = "Password"

    const passwordinput = document.createElement("input")
    passwordinput.type = "password"
    passwordinput.placeholder = "password"
    passwordinput.id = "password"

    const tpassword = document.createElement("i")
    tpassword.className = "fa-solid fa-eye-slash toggle"
    tpassword.id = "togglepassword"

    const passwordsuccess = document.createElement("i")
    passwordsuccess.className = "fa-solid fa-circle-check success"

    const passworderror = document.createElement("i")
    passworderror.className = "fa-solid fa-circle-exclamation error"

    const passwordsmall = document.createElement("small")
    passwordsmall.innerText = "Error Message"

    userpassword.appendChild(passwordlabel)
    userpassword.appendChild(passwordinput)
    userpassword.appendChild(tpassword)
    userpassword.appendChild(passwordsuccess)
    userpassword.appendChild(passworderror)
    userpassword.appendChild(passwordsmall)
    
    form.appendChild(userpassword)

// ---conform password
    const usercpassword = document.createElement("div")
    usercpassword.className = "field"

    const cpasswordlabel = document.createElement("label")
    cpasswordlabel.innerText = "Password"

    const cpasswordinput = document.createElement("input")
    cpasswordinput.type = "password"
    cpasswordinput.placeholder = "conformpassword"
    cpasswordinput.id = "cpassword"

    const tcpassword = document.createElement("i")
    tcpassword.className = "fa-solid fa-eye-slash toggle"
    tcpassword.id = "togglecpassword"

    const cpasswordsuccess = document.createElement("i")
    cpasswordsuccess.className = "fa-solid fa-circle-check success"

    const cpassworderror = document.createElement("i")
    cpassworderror.className = "fa-solid fa-circle-exclamation error"

    const cpasswordsmall = document.createElement("small")
    cpasswordsmall.innerText = "Error Message"

    usercpassword.appendChild(cpasswordlabel)
    usercpassword.appendChild(cpasswordinput)
    usercpassword.appendChild(tcpassword)
    usercpassword.appendChild(cpasswordsuccess)
    usercpassword.appendChild(cpassworderror)
    usercpassword.appendChild(cpasswordsmall)
    
    form.appendChild(usercpassword)

//---terms and condition
    const tandc = document.createElement("div")
    tandc.className = "field"

    const tandcinput = document.createElement("input")
    tandcinput.type = "checkbox"
    tandcinput.id = "tc"
    tandcinput.className = "terms"

    const tandclabel = document.createElement("label")
    tandclabel.setAttribute("for","tc")
    tandclabel.innerText = "I Agree Terms and Conditions"

    const tandcsmall = document.createElement("small")
    tandcsmall.innerHTML = "Error Message"

    tandc.appendChild(tandcinput)
    tandc.appendChild(tandclabel)
    tandc.appendChild(tandcsmall)

    form.appendChild(tandc)

//---button---
    //submit button
    const button = document.createElement("input")
    button.type ="submit"
    button.className = "button"
    button.id = "btn"

    form.appendChild(button)
    

//form added to the section 
    div.appendChild(form)

//div table
    // create table
        const table = document.createElement("table")
        table.className = "table"
        table.id="table"

        // create header row
        const headerRow = document.createElement("tr")

        const col1 = document.createElement("th")
        col1.textContent = "Username"

        const col2 = document.createElement("th")
        col2.textContent = "Email"

        const col3 = document.createElement("th")
        col3.textContent = "Password"

        // append headings to row
        headerRow.appendChild(col1)
        headerRow.appendChild(col2)
        headerRow.appendChild(col3)

        // append row to table
        table.appendChild(headerRow)

        // append table to div
        div.appendChild(table)




//added to the body
    document.body.appendChild(section)

    

//form validations


const uname=document.getElementById("uname")
const email=document.getElementById("email")
const password= document.getElementById("password")
const cpassword = document.getElementById("cpassword")
const tc=document.getElementById("tc")
const togglepassword = document.getElementById("togglepassword")
const togglecpassword = document.getElementById("togglecpassword")

let isvalidName = false
let isvalidemail = false
let isvalidpassword = false 
let isvalidcpassword = false 
let ischecked = false
let isedit = false
let editindex = null
let editrow = null


uname.addEventListener('keyup',checkeduname)
email.addEventListener('keyup',checkedemail)
password.addEventListener('keyup',checkedpassword)
cpassword.addEventListener("keyup",checkcpassword)


form.addEventListener("submit",(e)=>{
    e.preventDefault()
    Validate()
    
})

function Validate() {
    
    isvalidName = false
    isvalidemail = false
    isvalidpassword = false
    isvalidcpassword = false
    ischecked = false

    checkeduname()
    checkedemail()
    checkedpassword()
    checkcpassword()

    if (!tc.checked) {
        setError(tc, 'Click on agree terms and conditions')
    } else {
        setsuccess(tc)
        ischecked = true
    }

    if (isvalidName && isvalidemail && isvalidpassword && isvalidcpassword && ischecked) {
        let user = {
            name: uname.value,
            email: email.value,
            password: password.value
        }

        //APPEND to existing users
        let users = JSON.parse(localStorage.getItem("userDeatils")) || []

        if(isedit && editindex != null){
            users[editindex] = user
            localStorage.setItem("userDeatils",JSON.stringify(users))

            const cells = editrow.querySelectorAll("td")
            cells[0].textContent = user.name
            cells[1].textContent = user.email
            cells[2].textContent = user.password

            // Reset edit mode
            isedit = false
            editindex = null
            editrow = null
            tablegenerater()
            form.reset() 
            formrestUI()

        }
        else{
            users.push(user)
            localStorage.setItem("userDeatils", JSON.stringify(users))
            appendSingleUser(user, users.length - 1)
            form.reset()
            formrestUI()
        }
        
        
        formrestUI()
         
    }
}

const formrestUI = () =>{
    const field = document.querySelectorAll(".field")
    field.forEach(field =>{
        field.classList.remove("success","error")
        
        const small = document.querySelectorAll(".small")
        if(small){
            small.innerText=""
        }
        const successIcon = field.querySelector(".fa-circle-check");
        const errorIcon = field.querySelector(".fa-circle-exclamation");

        if (successIcon) {
            successIcon.classList.remove("success"); // Hide success icon
        }
        if (errorIcon) {
            errorIcon.classList.remove("error"); // Hide error icon
        }

        // Reset the input field if necessary
        const input = field.querySelector("input");
        if (input) {
            input.value = ""; // Clear input value (optional)
        }
    })

}


const tablegenerater = () => {
    const GetUsers = JSON.parse(localStorage.getItem("userDeatils")) || []

    const table = document.getElementById("table")

    table.innerHTML=""
     // create header row
        const headerRow = document.createElement("tr")

        const col1 = document.createElement("th")
        col1.textContent = "Username"

        const col2 = document.createElement("th")
        col2.textContent = "Email"

        const col3 = document.createElement("th")
        col3.textContent = "Password"

        // append headings to row
        headerRow.appendChild(col1)
        headerRow.appendChild(col2)
        headerRow.appendChild(col3)

        // append row to table
        table.appendChild(headerRow)

        // append table to div
        div.appendChild(table)

    GetUsers.forEach((user, index) => {
        const row = document.createElement("tr")

        const nameCell = document.createElement("td")
        nameCell.textContent = user.name
        row.appendChild(nameCell)

        const emailCell = document.createElement("td")
        emailCell.textContent = user.email
        row.appendChild(emailCell)

        const passwordCell = document.createElement("td")
        passwordCell.textContent = user.password
        row.appendChild(passwordCell)

        // Edit button cell
        const editCell = document.createElement("td")
        const editBtn = document.createElement("button")
        editBtn.textContent = "Edit"
        editBtn.style.background = "red"
        editBtn.style.color = "white"
        editBtn.style.border = "none"
        editBtn.style.padding = "5px 10px"
        editBtn.style.cursor = "pointer"

        // Attach edit functionality
        editBtn.addEventListener("click", () => {
            uname.value = user.name
            email.value = user.email 
            password.value = user.password
            cpassword.value = password.value
            

            isedit = true 
            editindex = index
            editrow = row
            formrestUI
        })

         //Delete Button Row
        const delCell = document.createElement("td")
        const delBtn = document.createElement("button")
        delBtn.textContent = "Delete"
        delBtn.style.background = "#e74c3c"
        delBtn.style.color = "white"
        delBtn.style.border = "none"
        delBtn.style.padding = "5px 10px"

        //Delet row
        delBtn.addEventListener("click", () => {
            let users = JSON.parse(localStorage.getItem("userDeatils")) || []
            users.splice(index, 1) 
            localStorage.setItem("userDeatils", JSON.stringify(users))
            tablegenerater()
        })


        editCell.appendChild(editBtn)
        delCell.appendChild(delBtn)
        row.appendChild(editCell)
        row.appendChild(delCell)

        table.appendChild(row)

       
    })
}

function appendSingleUser(user, index) {
    const table = document.getElementById("table");

    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = user.name;
    row.appendChild(nameCell);

    const emailCell = document.createElement("td");
    emailCell.textContent = user.email;
    row.appendChild(emailCell);

    const passwordCell = document.createElement("td");
    passwordCell.textContent = user.password;
    row.appendChild(passwordCell);

    // Edit button
    const editCell = document.createElement("td");
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.style.background = "red";
    editBtn.style.color = "white";
    editBtn.style.border = "none";
    editBtn.style.padding = "5px 10px";
    editBtn.style.cursor = "pointer";

    editBtn.addEventListener("click", () => {
        uname.value = user.name;
        email.value = user.email;
        password.value = user.password;
        cpassword.value = user.password;

        isedit = true;
        editindex = index;
        editrow = row;
    });

    // Delete button
    const delCell = document.createElement("td");
    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.style.background = "#e74c3c";
    delBtn.style.color = "white";
    delBtn.style.border = "none";
    delBtn.style.padding = "5px 10px";

    delBtn.addEventListener("click",() =>{
            let users = JSON.parse(localStorage.getItem("userDeatils"))
            console.log("delte:",users[index])
            localStorage.removeItem(users[index])

            
            tablegenerater()

        })

        editCell.appendChild(editBtn)
        delCell.appendChild(delBtn)
        row.appendChild(editCell)
        row.appendChild(delCell)

        table.appendChild(row)

}





function setError(input,message){
        let parent=input.parentElement
        let small=parent.querySelector("small")
        small.innerText=message
        parent.classList.add('error')
        parent.classList.remove('success')
    }

    function setsuccess(input,message){
        let parent=input.parentElement
        parent.classList.add('success')
        parent.classList.remove('error')
    }

    function emailCheck(input){
        let emailReg=/^[a-z0-9._%+-]+@gmail\.com$/
        let valid=emailReg.test(input)
        return valid
    }

function checkeduname(){
    let namevalue=uname.value.trim()

    if(namevalue === ""){
        setError(uname,'username cannot emppty')
    }
    else if(namevalue.length<3){
        setError(uname,'username atleast 3 characters')
    }
    else{
        setsuccess(uname)
        isvalidName = true
    }
}

function checkedemail(){
    let emailvalue = email.value.trim()

    if(emailvalue === ""){
        setError(email,'emial cannot empty')
    }
    else if(!emailCheck(emailvalue)){
        setError(email,'enter valid email id')
    }
    else{
        setsuccess(email)
        isvalidemail = true
    }
}

function checkedpassword(){
    let passwordvalue=password.value.trim()

    if(passwordvalue === ''){
        setError(password,'password cannot be empty')
    }
    else if(passwordvalue.length<8){
        setError(password,'password should be mimumum 8 characters')
    }
    else{
        setsuccess(password)
        isvalidpassword = true
    }

}

function checkcpassword(){
    let cpasswordvalue=cpassword.value.trim()
    let passwordvalue=password.value.trim()

    if(cpasswordvalue === ""){
        setError(cpassword,'password cannot be empty')
    }
    else if(cpasswordvalue!== passwordvalue){
        setError(cpassword,'cpassword cannot match with password')
    }
    else{
        setsuccess(cpassword)
        isvalidcpassword = true
    }
}

togglepassword.addEventListener('click', () => {
    const type = password.getAttribute("type") === "password" ? "text" : "password"
    password.setAttribute("type", type)

    if (type === "password") {
        togglepassword.classList.remove("fa-eye")
        togglepassword.classList.add("fa-eye-slash")
    } else {
        togglepassword.classList.remove("fa-eye-slash")
        togglepassword.classList.add("fa-eye")
    }
})

togglecpassword.addEventListener('click', () =>{
    const type = cpassword.getAttribute("type") === "password" ? "text" : "password"
    cpassword.setAttribute("type", type)

    if (type === "password") {
        togglecpassword.classList.remove("fa-eye")
        togglecpassword.classList.add("fa-eye-slash")
    } else {
        togglecpassword.classList.remove("fa-eye-slash")
        togglecpassword.classList.add("fa-eye")
    }
})

tablegenerater()
    