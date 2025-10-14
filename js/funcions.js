function confirmaRegistre() {
    alert("registrant estudiant");
    document.getElementById("formDiv").innerHTML = "<p class='important'>T'has registrat amb èxit!</p>";
    console.log("registrant estudiant");
    return false;
}

async function carregaMencions() {
    //step zero: accedir al tag y el valor
    let grau = document.getElementById("graus").value
    //step one: fer el fecht y concatenar el valor
    let response = await fetch("mencions.php?grau=" + grau)
    //step two: llegir la resposta
    let options = await response.text();
    //step three: posar la resposta al tag
    document.getElementById("mencions").innerHTML = options;
}