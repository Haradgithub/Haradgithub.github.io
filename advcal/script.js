let x
let currdate
let D
let M
img = ["placeholder.jpg","img1.jpg","img2.jpg","img3.jpg","img4.jpeg","img5.jpg","img6.jpg","img7.jpeg","img8.jpg","img9.jpg","img10.jpg","img11.jpg","img12.jpeg","img13.jpg","img14.jpg","img15.jpg","img16.jpeg","img17.jpg","img18.jpg","img19.jpg","img20.jpeg","img21.jpg","img22.jpg","img23.jpg","img24.jpg"]
function date()
{
const date = new Date();
let day = date.getDate();
let month = date.getMonth() + 1;
let year = date.getFullYear();
currdate = `${day}-${month}-${year}`;
console.log(currdate); 
D = day
M = month
if((D==7)&&(M==12))
{
document.getElementById("wysw").innerHTML =  '<div id="floating" style="background-color: #00000000;"><Marquee scrollamount="30">Sto lat Michal Andrzej</Marquee></div>'
setTimeout(() => {  document.getElementById("wysw").innerHTML = '' }, 11500);
}
}


function day(x) 
{
    console.log(x);
    console.log(D)
    if((D>=x)&&(M==12))
    {
        console.log('ok')
        console.log(img[x])
        document.getElementById("wysw").innerHTML = '<span id="floating" onclick="usun()"> <img src="images/'+img[x]+' " alt="tu powinien byc obrazek"></span>'
    }
    else
    {
        console.log("dupa")
    }
}
function usun()
{
    document.getElementById("wysw").innerHTML = ''
}
