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
    let opts=["+","-","*","/","%"];
    for(let i=0;i<text.length-1;i++)
    {

        if(opts.includes(text[i]))
        {
            screen_text=operate(text[i],+text.slice(0,i),+text.slice(i+1));
            
            console.log(opt_count);
            result_flag=1;
            opt_count--;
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
{ return Math.round(100*a/b)/100;}

function remainder(a,b)
{ return a%b;}
function operate(opt ,opd1,opd2)
{
    console.log(opd1+" "+opd2);
    if(typeof(opd1)!== "number" || typeof(opd2)!== "number"|| Number.isNaN(opd2))
    {  
        return "invalid expression";
    }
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
        if(opd2===0)
        {
            return "fatal error";
        }
        return division(opd1,opd2);
    }
    else if(opt="%")
    {
        if(opd2===0)
        {
            return "fatal error";
        }
        return remainder(opd1,opd2);
    }

}

//main

let screen_text="";
let opt_count=0;
let result_flag=0;
let dec_count=0;
let prior_dec=0;
update_screen(screen_text);
const btndiv=document.querySelector(".buttons");
const numdiv=document.querySelector(".numbers");
const optdiv=document.querySelector(".operators");
const otherdiv=document.querySelector(".other");
const clearbtn=document.querySelector("#clear");


btndiv.addEventListener("click",function getdata(e){
    
    let tar=e.target;
    let data=tar.textContent;
    
    if(tar.classList.contains("opt"))
    {
        opt_count++;
        prior_dec=dec_count;
        dec_count=0;

        if(opt_count>1)
        {
            compute(screen_text);
        }
        result_flag=0;
    }
    if(result_flag===1)
    {
        screen_text=""
        opt_count=0;
        result_flag=0;
    }
    
    if(data==="clear")
    {
        screen_text=""
        opt_count=0;
        dec_count=0;
    }
    else if(data==="back")
    {
        if(screen_text[screen_text.length-1]===".")
        {
            dec_count=0;
        }
        if(screen_text[screen_text.length-1]==="+"||
           screen_text[screen_text.length-1]==="-"||
           screen_text[screen_text.length-1]==="*"||
           screen_text[screen_text.length-1]==="/"||
           screen_text[screen_text.length-1]==="%")
        {
            dec_count=prior_dec;
        }
        
        screen_text=screen_text.slice(0,screen_text.length-1);
        if(screen_text==="")
        {
            opt_count=0;
        }
        
    }
    else if(data==="=")
    {
        compute(screen_text);
    }
    else if(data===".")
    {
        if(dec_count===0)
        {
            screen_text+=data;
            dec_count=1;
        }
    }
    else 
    {   
        screen_text+=data;
    }

    console.log("opt_count=",opt_count);
    update_screen(screen_text);
})
