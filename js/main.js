const buttonOpenModal = document.getElementById('button-modal')
const modal = document.getElementById('modal')
const buttonSubmit = document.getElementById('submit')
const overlay = document.getElementById('overlay')
const buttonModalSecond = document.getElementById('button-modal-second')

buttonOpenModal.addEventListener("click", () => {
  modal.style.display = 'grid'
  overlay.style.display = 'block'

})
buttonModalSecond.addEventListener("click", () => {
  modal.style.display = 'grid'
  overlay.style.display = 'block'

})

buttonSubmit.addEventListener('click', () => {
  modal.style.display = 'none'
  overlay.style.display = 'none'
})

const carImg = document.getElementById('car-img')
const carSecondImg = document.getElementById('car-second-img')
const btnBlack = document.getElementById('color-black')
const btnWhite = document.getElementById('color-white')
const btnGray = document.getElementById('color-gray')
const btnBlackSecond = document.getElementById('car-sacond-black')
const btnWhiteSecond = document.getElementById('car-sacond-white')
const btnGraySecond = document.getElementById('car-sacond-gray')
const btnRedSecond = document.getElementById('car-sacond-red')

btnBlack.addEventListener("click", () => {
  carImg.src = 'img/01ca95dd7e499a0c22cf6e07ab20377c5c3c76bf.png'

})
btnWhite.addEventListener("click", () => {
  carImg.src = 'img/adaac129863fef02135369d562b1ed20110274c4.png'

})
btnGray.addEventListener("click", () => {
  carImg.src = 'img/grayCar.png'

})


// second

btnBlackSecond.addEventListener("click", () => {
  carSecondImg.src = 'img/3ed65ddd1fe54af739260086f77c00e0f42f3c52.png'

})
btnWhiteSecond.addEventListener("click", () => {
  carSecondImg.src = 'img/3b5968f2f164f6003d4872b0b73972032cb1db0d.png'

})
btnGraySecond.addEventListener("click", () => {
  carSecondImg.src = 'img/7fa9d99c980f813e5b5171f632ca831648540a27.png'

})
btnRedSecond.addEventListener("click", () => {
  carSecondImg.src = 'img/1766c1e475ea5ba9a0890a344bdb4521b047016d.png'

})


