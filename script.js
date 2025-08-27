console.log("hello");
//essential decarations
const screendiv=document.querySelector(".screen");

//functions
function update_screen(text)
{
    
    screendiv.textContent=text;
    
}
function compute(text)
{
    let opt_index;
    let opts=["+","-","*","/"];
    for(let i=0;i<text.length;i++)
    {

        if(opts.includes(text[i]))
        {
            screen_text=operate(text[i],+text.slice(0,i),+text.slice(i+1));
            break;
        }
    }
}
function add(a,b)
{ return a+b;}

function subtract(a,b)
{ return a-b;}

function multiply(a,b)
{ return a*b;}

function division(a,b)
{ return a/b;}

function operate(opt ,opd1,opd2)
{
    if(opt==="+") 
    {
        return add(opd1,opd2);
    }
    else if(opt==="-")
    {
        return subtract(opd1,opd2);
    }
    else if(opt==="*")
    {
        return multiply(opd1,opd2);
    }
    else if(opt==="/")
    {
        return division(opd1,opd2);
    }
}
//main

let screen_text="";
let opt_count=0;
update_screen(screen_text);
const btndiv=document.querySelector(".buttons");
const numdiv=document.querySelector(".numbers");
const optdiv=document.querySelector(".operators");
const otherdiv=document.querySelector(".other");
const clearbtn=document.querySelector("#clear");

for(let i=0;i<10;i++)
{
    const num=document.createElement("div");
    num.textContent=i;
    numdiv.appendChild(num);
}

btndiv.addEventListener("click",function getdata(e){
    
    let tar=e.target;
    let data=tar.textContent;

    if(tar.classList.contains("opt"))
    {
        opt_count++;
        if(opt_count>1)
        {
            compute(screen_text);
        }
    }
    if(data==="clear")
    {
        screen_text=""
        opt_count=0;
    }
    else 
    {
        screen_text+=data;
    }

    update_screen(screen_text);
})
