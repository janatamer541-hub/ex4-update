let popupkeys = document.querySelectorAll("#Gallery .item i"),
    popupEle = document.querySelector(".popup"),
    popupBox = popupEle.querySelector(" .box"),
    popupImg = popupEle.querySelector("img"),
    popupIndicators = popupEle.querySelectorAll(".indicators li"),
    currentImgIndex,
    imglist = document.querySelectorAll("#Gallery img"),
    nextPopup = popupEle.querySelector(".next"),
    prevPopup = popupEle.querySelector(".prev"),
    closePopup = popupEle.querySelector(".close"),
    popupIndicatorsContainer = popupEle.querySelector("ul");


popupkeys.forEach(function (popupkey){
        popupkey.addEventListener("click", function(e){

let currentImg = popupkey.parentElement.previousElementSibling,
    currentImgSrc = currentImg.getAttribute("src");
    currentImgIndex = currentImg.dataset.index;
/* popupEle.querySelector(".indicators li.active").classList.remove("active")
popupIndicators[currentImgIndex].classList.add("active"); or 
*/
updateIndicators();

/*  popupImg.setAttribute("src", currentImgSrc); */
updatePopupImg(currentImgSrc);
            togglepopup();
        });

    });
     popupEle.addEventListener("click", togglepopup);
     closePopup.addEventListener("click", togglepopup);

popupBox.addEventListener("click", function (e) {
   e.stopPropagation();
})
nextPopup.addEventListener("click", function(e){
    currentImgIndex = ++currentImgIndex %imglist.length;
    let nextImgIndex= currentImgIndex ,
    nextImgEle = imglist[nextImgIndex],
    nextImgSrc = nextImgEle.getAttribute("src") ;
popupImg.setAttribute("src", nextImgSrc);
 
updateIndicators();
});
prevPopup.addEventListener("click", function(e){
    currentImgIndex = (--currentImgIndex < 0) ? imglist.length - 1 : currentImgIndex ;
    let nextImgIndex= currentImgIndex ,
    nextImgEle = imglist[nextImgIndex],
    nextImgSrc = nextImgEle.getAttribute("src") ;

popupImg.setAttribute("src", nextImgSrc);
 
updateIndicators();
});
popupIndicators.forEach(function(popupIndicator){
popupIndicator.addEventListener("click",function(){
let popupIndicatorsArr = Array.from (popupIndicators);
currentImgIndex = popupIndicatorsArr.indexOf(popupIndicator);
let currentImgEle = imglist[currentImgIndex];
let currentImgSrc = currentImgEle.getAttribute("src");
updatePopupImg(currentImgSrc);
updateIndicators()
});
})