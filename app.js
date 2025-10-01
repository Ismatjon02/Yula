

var btn = document.querySelector('#btn-categori')
var yula = document.querySelector('.yulas')
var mymenu = document.querySelector('#mymenu')
var btnMenu = document.querySelector('.catigor')

btn.addEventListener('click',  (e) => {
   
        if (yula.className === "yulas" ){
        	 yula.style.display = 'none'
        	 mymenu.style.display = 'block'
                  }
        });
btnMenu.addEventListener('click',  (e) => {
        var g = 5;

         if ( g === 5){
          	mymenu.style.display = 'none'
        	yula.style.display = 'block'

                  }    
});


const carou = document.querySelector(".caru"),
firstIm = carou.querySelectorAll("img")[0];
arrowIcons = document.querySelectorAll(".carousel_1 button");


let DragStart = false, prePageX, preScrollLeft;
let firstImWidth = firstIm.clientWidth  + 14;

arrowIcons.forEach( icon => {
   icon.addEventListener("click", () => {
   	carou.scrollLeft += icon.id == "left" ? -firstImWidth : firstImWidth;
   	console.log(icon);
   });
});   

/*///////////////*/

const carousel = document.querySelector(".caru_radiuse"),
firstImg = carousel.querySelectorAll("img")[0];
arrowIcons = document.querySelectorAll(".carousel_2 button");


let isDragStart = false, prevPageX, prevScrollLeft;
let firstImgWidth = firstImg.clientWidth  + 14;

arrowIcons.forEach( icon => {
   icon.addEventListener("click", () => {
   	carousel.scrollLeft += icon.id == "left" ? -firstImgWidth : firstImgWidth;
   	console.log(icon);
   });
});   



const caro = document.querySelector(".radiuse"),
firstI = caro.querySelectorAll("img")[0];
arrowIcons = document.querySelectorAll(".carousel_3 button");


let DraggStart = false, prPageX, prScrollLeft;
let firstIWidth = firstI.clientWidth  + 14;

arrowIcons.forEach( icon => {
   icon.addEventListener("click", () => {
   	caro.scrollLeft += icon.id == "left" ? -firstIWidth : firstIWidth;
   	console.log(icon);
   });
});   

console.log("fersfd");


/*carousel.addEventListener("click", () => {
   alert("bbb22");
   });*/
//alert("dffg");




const search = (e) => {
	const searchbox = document.getElementById("input").value.toUpperCase();
    const storeitems = document.getElementById("all");
    const product = document.querySelectorAll(".obyom");
    const pname = document.getElementsByTagName("p");
    /**/
    const p = document.querySelector(".none");
    const non = document.querySelector(".non");
    const no = document.querySelector(".no");


    

    //e.preventDefault();
     for (var i = 0; i < pname.length; i++) {
     	let match =product[i];//.getElementsByTagName('p')[0];
            console.log(match);

       if (match) {
       	let textvalue = match.textContent || match.innerHTML

        if (textvalue.toUpperCase().indexOf(searchbox) > -1) {
        	product[i].style.display = "";
        p.style.display = "none"
        non.style.display = "none"
        no.style.display = "none"



        }	
           else{
           	product[i].style.display = "none";
           	 /*p.style.display = ""
        non.style.display = ""*/
        no.style.display = ""
           }
       }
        // return product;
     }

};

const select = () => {
   const select = document.querySelector(".dropdown-toggle");
   const selectClass = document.querySelector(".select");
    
    let a = 4;
   if (a === 4) {
    selectClass.style.display = "block";
    select.style.display = "none";
    console.log("salom");
}
};
const selectClass = () => {
   const select = document.querySelector(".dropdown-toggle");
   const selectClass = document.querySelector(".select");
    
    let a = 5;
   if (a === 5) {
    selectClass.style.display = "none";
    select.style.display = "block";
    console.log("sal");
}
};
/*const select_novizni = () => {
   const novizni = document.querySelector(".novizni");
   const selectClass = document.querySelector(".select");
    
    let a = 5;
   if (a === 5) {
    selectClass.style.display = "none";
    select.style.display = "block";
    console.log("sal");
}
};*/

/*window.onload = () =>{
let input =	document.querySelector('#input')

input.oninput = function() {
	let value = this.value.trim();
    let list = document.querySelectorAll('.carousel_3 p')
     
     if (value != '') {
     	list.forEach(elem => {
     		if (elem.innerText.search(value) == -1){
     			elem.classList.add('hide')
     		}
     	});
     }
     else {
     	list.forEach(elem => {
     		elem.classList.remove('hide');
     	});
     }

};
};*/

 