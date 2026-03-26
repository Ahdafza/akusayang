let state = JSON.parse(localStorage.getItem("gameState")) || {
    level: 1,
    choice: 0
};

function save(){
    localStorage.setItem("gameState", JSON.stringify(state));
}

function show(id){
    document.querySelectorAll(".screen").forEach(e=>e.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

/* START */
function startGame(){
    if(state.level === 1){
        show("lvl1");
        generateChoices();
    } else if(state.level === 2){
        show("lvl2");
    } else if(state.level === 3){
        startTimer();
    } else {
        finalScene();
    }
}

/* LEVEL 1 */
function generateChoices(){
    let opsi = ["Kiri","Kanan","Maju","Mundur","Diam"];
    opsi.sort(()=>Math.random()-0.5);

    let c = document.getElementById("choices");
    c.innerHTML="";

    opsi.forEach(o=>{
        let b = document.createElement("button");
        b.className="btn ghost";
        b.innerText=o;
        b.onclick=pilih;
        c.appendChild(b);
    });
}

function pilih(){
    state.choice++;
    save();

    document.getElementById("text1").innerText =
    "Kamu yakin ini jalan yang berbeda...?";

    if(state.choice>=4){
        state.level=2;
        save();
        show("lvl2");
        document.getElementById("memoryText").innerText =
        "Ingat ini: aku memilih kamu";
    }

    generateChoices();
}

/* MEMORY */
function cekMemory(){
    let val=document.getElementById("jawaban").value.toLowerCase();
    if(val.includes("aku memilih kamu")){
        state.level=3;
        save();
        startTimer();
    } else alert("Coba lagi 😊");
}

/* TIMER */
function startTimer(){
    show("lvl3");
    let t=10;
    let i=setInterval(()=>{
        t--;
        timer.innerText=t;
        if(t<=0){
            clearInterval(i);
            show("chat");
        }
    },1000);
}

/* CHAT */
let count=0;

function sendChat(){
    let input=document.getElementById("chatInput");
    let text=input.value;
    if(!text)return;

    addMsg(text,"me");
    input.value="";

    setTimeout(()=>{
        addMsg(reply(text),"bot");
        count++;
        if(count>=3) finalScene();
    },800);
}

function addMsg(t,type){
    let box=document.getElementById("chatBox");
    let d=document.createElement("div");
    d.className="msg "+type;
    d.innerText=t;
    box.appendChild(d);
    box.scrollTop=box.scrollHeight;
}

function reply(t){
    t=t.toLowerCase();
    if(t.includes("siapa")) return "Aku... yang selalu memperhatikan kamu 😊";
    if(t.includes("kenapa")) return "Karena kamu penting";
    return "Aku denger kok...";
}

/* FINAL */
function finalScene(){
    show("final");

    document.getElementById("finalText").innerHTML = `
    Kamu sudah sampai sejauh ini...<br><br>
    Semua jalan yang kamu pilih selalu kembali ke sini.<br><br>
    Karena sebenarnya...<br>
    aku tidak pernah memberi jalan keluar 😊<br><br>
    Aku hanya ingin tahu...<br>
    apakah kamu akan memilih aku ❤️
    `;

    let img=document.querySelector(".photo");
    let blur=8;
    let i=setInterval(()=>{
        blur--;
        img.style.filter=`sepia(1) blur(${blur}px)`;
        if(blur<=0) clearInterval(i);
    },200);

    localStorage.setItem("playedBefore",true);
}

/* BUTTON */
function kabur(){
    let b=document.querySelector(".ghost");
    b.style.position="absolute";
    b.style.top=Math.random()*window.innerHeight+"px";
    b.style.left=Math.random()*window.innerWidth+"px";
}

function yes(){
    localStorage.clear();
    document.body.innerHTML="<h1 style='margin-top:100px'>💖 AKHIRNYA 💖</h1>";
}