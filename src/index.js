const DescVis1 = document.querySelector(".descript1");
const DescVis2 = document.querySelector(".descript2");
const DescVis3 = document.querySelector(".descript3");
const DescVis4 = document.querySelector(".descript4");

const mapclick1 = document.querySelector(".map-point1");
const mapclick2 = document.querySelector(".map-point2");
const mapclick3 = document.querySelector(".map-point3");
const mapclick4 = document.querySelector(".map-point4");

const DescViss = [DescVis1,DescVis2,DescVis3,DescVis4];
const mapclicks = [mapclick1,mapclick2,mapclick3,mapclick4];

mapclicks.forEach((btn,index) => {
  btn.addEventListener('click',(e) => {
    e.preventDefault();
    const CurrentDesc = DescViss[index];
    const IsOpen = CurrentDesc.classList.contains('active');

    DescViss.forEach(item => item.classList.remove('active'));

    if (!IsOpen) {
      CurrentDesc.classList.add('active');
    }
  })
})