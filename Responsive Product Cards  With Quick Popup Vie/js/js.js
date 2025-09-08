const reviewCols = document.querySelectorAll('.review-col');
const prevBtns = document.querySelectorAll('.prevbtn');
const nextBtns = document.querySelectorAll('.nextbtn');

let currentIndex = 0;

const update= () =>{
  reviewCols.forEach((col, index) =>{
    col.style.display = index === currentIndex ? "block" : "none"
  })
}

prevBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
   if(currentIndex  > 0){
     currentIndex --;
     update();
   }
  })
})


nextBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
   if(currentIndex < reviewCols.length - 1){
     currentIndex ++;
     update();
   }
  })
})