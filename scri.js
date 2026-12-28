const wi_combis=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]
p1=[]
p2=[]
let result="";
const l=document.querySelectorAll(".btn");
const disp=document.querySelector(".disp");
const ini={p1:0,p2:0,dr:0};
let scores=JSON.parse(localStorage.getItem("scores")) || {...ini};
let c=0;
const turn=document.querySelector("#turn");
const s1=document.querySelector(".scdisp1");
const s2=document.querySelector(".scdisp2");
const sd=document.querySelector(".scdispd");
const updateDisplay=()=>{
    scores=JSON.parse(localStorage.getItem("scores")) || { ...ini };
    console.log(scores)
    s1.innerText=scores.p1;
    s2.innerText=scores.p2;
    sd.innerText=scores.dr;
};
updateDisplay();
for(const [i,ll] of l.entries()){
    ll.addEventListener("click",()=>{
        if(c%2==0){
            p1.push(i);
            ll.innerText='✖';
            turn.innerText='〇';
            turn.style.color='red'; 
        }
        else{
            p2.push(i);
            ll.innerText='〇';
            ll.style.color="red";
            turn.innerText='✖';
            turn.style.color='yellow';     
        }
        ll.disabled=true;
        let r=checkResult(c,p1,p2);
        if(r=='w1'){
            result="PLAYER 1";
            disp.innerText=result;
            document.querySelector(".emoji").innerText='♕';
            upScore(r);
            updateDisplay();
            disableAll();
            return;
        }
        else if(r=='w2'){
            result="PLAYER 2";
            disp.innerText=result;
            document.querySelector(".emoji").innerText='♕';
            upScore(r);
            updateDisplay();
            disableAll();
            return;
        }
        if(isdraw(c)){
            result="DRAW";
            disp.innerText=result;
            document.querySelector(".emoji").innerText='🤝︎';
            upScore(r);
            updateDisplay();
            disableAll();
        }
    c++;
    });
}
const disableAll=()=> {
  for (const btn of l) {
    btn.disabled = true;
  }
};
const isdraw=(c)=>{
    if(c==8) return true;
    return false;
};
const checkResult=(c,p1,p2)=>{
    if(p1.length<3) return null;
    let k1=0;
    for(const i of wi_combis){
        for(const j of p1){
            if(i.includes(j)){
                k1+=1;
            }
        }
        if(k1==3) return 'w1';
        else k1=0;
    }
    let k2=0;
    for(const i of wi_combis){
        for(const j of p2){
            if(i.includes(j)){
                k2+=1;
                
            }
        }
        if(k2==3) return 'w2';
        else k2=0;
    }
};

const upScore=(r)=>{
    if(r=='w1') scores.p1++;
    else if(r=='w2') scores.p2++;
    else scores.dr++;
    localStorage.setItem("scores",JSON.stringify(scores));
};
const replay=document.querySelector(".replay");
const reset=document.querySelector(".reset");
replay.addEventListener("click",()=>{
    location.reload();
});
reset.addEventListener("click",()=>{
    localStorage.setItem("scores",JSON.stringify(ini));
    console.log(localStorage);
    updateDisplay();
});
console.log(replay,reset);
console.log(result);
