let nome = "Asaf";

for(let i = 0; i <10; i = i + 1) {

    if(i == 3) {
        nome = "Lunna"
    }

    if(i == 5 && nome == "Lunna") {
        console.log("O nome é Lunna, pode parar");
        break;
    }

    console.log(i);
}