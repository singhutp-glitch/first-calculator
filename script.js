console.log("hello");
//functions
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