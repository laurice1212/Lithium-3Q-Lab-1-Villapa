function calcInp() {
    let c = 2.9978 * 10**8;
    let velocity = parseFloat(document.getElementById("V").value);
    let mass = parseFloat(document.getElementById("M").value);


    let rke = ((1 / Math.sqrt(1 - (velocity**2 / c**2))) - 1) * mass * c**2
    let output = `${rke}`;

    document.getElementById("result").innerText = output ;
}