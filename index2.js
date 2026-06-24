function send() {
    let weight = document.getElementById("weight").value;
    let height = document.getElementById("height").value;
    let unit = document.getElementById("heightUnit").value;
    let result = document.getElementById("result");
    let type = document.getElementById("type");
    fetch(`http://localhost:3001/?w=${weight}&h=${height}&u=${unit}`)
        .then((res) => {
            return res.json();
        })
        .then((data) => {
            if (data.error) {
                result.innerHTML = "Error : " + data.error;
                type.innerHTML = "";
            } else {
                result.innerHTML = "Result: " + data.bmi;
                type.innerHTML = "Category: " + data.type;
            }

            console.log(data);
        })
}