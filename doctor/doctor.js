const tbody = document.getElementById('tbody')
const paitentCount = document.getElementById('paitentsCount')

let paitent = JSON.parse(localStorage.paitents)

function showPaitents()
{
    let table = ''
    for(let i = 0 ; i< paitent.length ; i++){
        paitent[i]
        table +=`
        <tr>
        <td>${i+1}</td>
        <td>${paitent[i].name}</td>
        <td>${paitent[i].age}</td>
        <td>${paitent[i].feeling}</td>
        <td><button onclick="deletPaitent(${i})" id="delet">delet</button></td>
        </tr>
        `
    }
    if (localStorage.paitents != null)
    {
        paitentCount.innerHTML = `
        <button id="btnc">Paitents Count ( ${paitent.length} )</button>
        `
    }
    else{
        paitentCount.innerHTML = ''
    }
    tbody.innerHTML = table
}
showPaitents()

function deletPaitent(i)
{
    paitent.splice(i,1)
    localStorage.paitents = JSON.stringify(paitent)
    showPaitents()
}