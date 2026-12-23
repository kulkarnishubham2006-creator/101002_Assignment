let count=0;

let counter=document=document.getElementById("counter");

function increment(){
    count++;
    updateCounter();
}

function decrement(){
    count--;
    updateCounter();
}

function reset(){
    count=0;
    updateCounter();
}

function updateCounter(){
    counter.textContent=count;

    if(count>0){
        counter.style.color="green";
    }
    else if(count<0){
        counter.style.color="red";
    }
    else{
        counter.style.color="black";
    }
}