console.log("hello");
//functions
function update_screen(text,screen)
{
    if(text)
    {    
        screen.textContent=text;
    }
    else{
        screen.textContent="123";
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
console.log(operate("+",10,5));
let screen_text="123";
const btndiv=document.querySelector(".buttons");
const numdiv=document.querySelector(".numbers");
const optdiv=document.querySelector(".operators");
const otherdiv=document.querySelector(".other");
const screendiv=document.querySelector(".screen");

update_screen(screen_text,screendiv);
for(let i=0;i<10;i++)
{
    const num=document.createElement("div");
    num.textContent=i;
    numdiv.appendChild(num);
}

btndiv.addEventListener("click",function getdata(e){
    let tar=e.target;
    let data=tar.textContent;
    screen_text+=data;
    update_screen(screen_text,screendiv);
})