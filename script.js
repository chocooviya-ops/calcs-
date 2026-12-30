function display(num) {
    outputScreen.value += num;
}

function calculate() {
    try {
        if (!/^[0-9+\-*/%.() ]+$/.test(outputScreen.value))
            throw "Invalid";

        outputScreen.value = eval(outputScreen.value);

        if (!Number.isFinite(Number(outputScreen.value)))
            throw "Invalid";
    }
    catch(err) {
        alert("Invalid");
        outputScreen.value = "";
    }
}

function clearScreen() {
    outputScreen.value = "";
}

function del() {
    outputScreen.value =
    outputScreen.value.slice(0,-1);
}