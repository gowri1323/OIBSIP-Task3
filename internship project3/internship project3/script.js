function convertTemp() {
    let temp = parseFloat(document.getElementById("tempInput").value);
    let type = document.getElementById("convertType").value;
    let result = document.getElementById("result");

    if (isNaN(temp)) {
        result.innerHTML = "❌ Please enter a valid number!";
        return;
    }

    let output;

    switch (type) {
        case "cToF":
            output = (temp * 9/5) + 32;
            result.innerHTML = `${temp}°C = ${output.toFixed(2)}°F`;
            break;

        case "fToC":
            output = (temp - 32) * 5/9;
            result.innerHTML = `${temp}°F = ${output.toFixed(2)}°C`;
            break;

        case "cToK":
            output = temp + 273.15;
            result.innerHTML = `${temp}°C = ${output.toFixed(2)}K`;
            break;

        case "kToC":
            output = temp - 273.15;
            result.innerHTML = `${temp}K = ${output.toFixed(2)}°C`;
            break;

        case "fToK":
            output = (temp - 32) * 5/9 + 273.15;
            result.innerHTML = `${temp}°F = ${output.toFixed(2)}K`;
            break;

        case "kToF":
            output = (temp - 273.15) * 9/5 + 32;
            result.innerHTML = `${temp}K = ${output.toFixed(2)}°F`;
            break;
    }
}
