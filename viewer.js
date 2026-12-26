let page = 1;

const totalPages = 4;



function updatePage(){

  document.getElementById("manga").src =
  "images/00" + page + ".jpg";


  document.getElementById("pageNumber").textContent =
  page;


  updateButtons();

}




function updateButtons(){

  const nextButton =
  document.getElementById("nextButton");


  const prevButton =
  document.getElementById("prevButton");



  // 位置を維持したまま非表示

  nextButton.style.visibility = "visible";

  prevButton.style.visibility = "visible";



  // 最初のページ

  if(page === 1){

    prevButton.style.visibility = "hidden";

  }



  // 最後のページ

  if(page === totalPages){

    nextButton.style.visibility = "hidden";

  }


}





function nextPage(){

  if(page < totalPages){

    page++;

    updatePage();

  }

}




function prevPage(){

  if(page > 1){

    page--;

    updatePage();

  }

}




// スワイプ

let startX = 0;



const swipeArea =
document.getElementById("swipeArea");



swipeArea.addEventListener("touchstart",function(e){

  startX =
  e.touches[0].clientX;

});



swipeArea.addEventListener("touchend",function(e){

  let endX =
  e.changedTouches[0].clientX;


  let diff =
  endX - startX;



  // 右へ → 次ページ

  if(diff > 50){

    nextPage();

  }



  // 左へ → 前ページ

  if(diff < -50){

    prevPage();

  }


});




// 初期表示

updatePage();




