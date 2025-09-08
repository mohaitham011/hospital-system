// call elements
const pname = document.getElementById('paietent-name')
const age = document.getElementById('age')
const city = document.getElementById('city')
const checking_options = document.getElementById('checking-options')
const paid = document.getElementById('paid')
const still = document.getElementById('still')
const male = document.getElementById('male')
const female = document.getElementById('female')
const feeling = document.getElementById('feeling')
const needs = document.getElementById('needs')
const needs_price = document.getElementById('needs-price')
const submit = document.getElementById('submit')
const cancel = document.getElementById('cancel')
const search = document.getElementById('search')
const tbody = document.getElementById('tbody')

// put create mood and update mood
let mood = 'create'
let tmp;
// prices function
checking_options.onclick = function(){

    if(checking_options.value == 'checking')
    {
        paid.value = +250
        still.value = 0
    }
    else if(checking_options.value == 'following'){
        paid.value = +50
        still.value = 0
    }
    else{
        paid.value = +100
        still.value = 0
    }
}

// money still function
function moneyStill(){

    if(checking_options.value == 'checking')
    {
        still.value = +250 - +paid.value
    }
    else if(checking_options.value == 'following'){
        still.value = +50 - +paid.value
    }
    else{
        still.value = +100 - +paid.value
    }

}

// parse elements from localstorage
let paitent_save;
if (localStorage.paitents != null){
    paitent_save = JSON.parse(localStorage.paitents)
}
else{
    paitent_save = [];
}

// create paitent
submit.onclick = function(){

    let newPaitent = {
        name:pname.value,
        age:age.value,
        city:city.value,
        checking_options:checking_options.value,
        paid:paid.value,
        still:still.value,
        feeling:feeling.value,
        needs:needs.value,
        needs_price:needs_price.value,
    }
  if(pname.value != '' && age.value != '' && paid.value !='' ){
    if(mood == 'create'){
    paitent_save.push(newPaitent)
    }else{
        paitent_save[tmp] = newPaitent
        mood = 'create'
        submit.innerHTML = 'Submit'
    }
    clearData()
    }
    // save data in localstorage
    localStorage.setItem('paitents' , JSON.stringify(paitent_save))
    readData()
}

// clear data
function clearData()
{

    pname.value = ''
    age.value = ''
    paid.value =''
    still.value =''
    male.value =''
    female.value =''
    needs_price.value =''

}
// cancel assign
cancel.onclick = function(){
    clearData()
    mood = 'create'
    submit.innerHTML = 'Submit'
}

// read data in table
function readData()
{
    let table = ''
    for(let i = 0 ; i <paitent_save.length ;i++){
        paitent_save[i]

        table += `
        <tr>
        <td>${i+1}</td>
        <td>${paitent_save[i].name}</td>
        <td>${paitent_save[i].age}</td>
        <td>${paitent_save[i].city}</td>
        <td>${paitent_save[i].checking_options}</td>
        <td>${paitent_save[i].paid}</td>
        <td>${paitent_save[i].still}</td>
        <td>${paitent_save[i].feeling}</td>
        <td>${paitent_save[i].needs}</td>
        <td>${paitent_save[i].needs_price}</td>
        <td><button onclick="updatePatient(${i})" id="update">update</button></td>
        <td><button onclick="deletPaitent(${i})"id="delet">delet</button></td>
    </tr>
        `
    }
    tbody.innerHTML = table

    let paietent_count = document.getElementById('paietent-count')
    if(paitent_save.length > 0)
    {
        // know paitent count
        paietent_count.innerHTML = `
        <button id="deletall">paitents count( ${paitent_save.length} )</button>
        `
    }
    else{
        paietent_count.innerHTML = ''
    }
}
readData()

// delet paitent
function deletPaitent(i)
{
    paitent_save.splice(i,1)
    localStorage.paitents = JSON.stringify(paitent_save)
    readData()
}

// update
function updatePatient(i)
{
    pname.value = paitent_save[i].name
    age.value = paitent_save[i].age
    city.value = paitent_save[i].city
    checking_options.value = paitent_save[i].checking_options
    paid.value = paitent_save[i].paid
    still.value = paitent_save[i].still
    feeling.value = paitent_save[i].feeling
    needs.value = paitent_save[i].needs
    needs_price.value = paitent_save[i].needs_price
    submit.innerHTML = 'Update'
    mood = 'update'
    tmp = i
    scroll({
        top:0,
        behavior:'smooth'
    })
}

// search paitent
function searchPaitent(value)
{
    let table = ''
    for (let i=0 ; i<paitent_save.length ; i++){
        
        if(paitent_save[i].name.includes(value)){
            table += `
            <tr>
            <td>${i+1}</td>
            <td>${paitent_save[i].name}</td>
            <td>${paitent_save[i].age}</td>
            <td>${paitent_save[i].city}</td>
            <td>${paitent_save[i].checking_options}</td>
            <td>${paitent_save[i].paid}</td>
            <td>${paitent_save[i].still}</td>
            <td>${paitent_save[i].feeling}</td>
            <td>${paitent_save[i].needs}</td>
            <td>${paitent_save[i].needs_price}</td>
            <td><button onclick="updatePatient(${i})" id="update">update</button></td>
            <td><button onclick="deletPaitent(${i})"id="delet">delet</button></td>
        </tr>
            `
        }
    
    }
    tbody.innerHTML = table
}
