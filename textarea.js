const textarea = document.getElementById("input");
let text = textarea.value;
const p = document.getElementById("feedback");
let likes = 0;
let dislikes = 0;
if (text.toLowerCase() == "yes"){
    likes++;
    p.textContent = "L: " + likes + ", DL: " + dislikes;
}
else if (text.toLowerCase() == "no"){
    dislikes++;
    p.textContent = "L: " + likes + ", DL: " + dislikes;
}else{
    console.log("ERROR! ARGUMENT " + text.toUpperCase() + "NOT EXCEPTED!");
}

