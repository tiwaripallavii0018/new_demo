const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true,
});
var timeout;
function circleSqueeze(){
    clearTimeout(timeout);
    // define default scale
    var xscale = 1;
    var yscale = 1;

    var xprev = 0;
    var yprev = 0;
    window.addEventListener("mousemove", function(dets){
        
        xscale = gsap.utils.clamp(.8,1.2,dets.clientX -xprev);
        yscale = gsap.utils.clamp(.8,1.2,dets.clientY - yprev);

        xprev = dets.clientX;
        yprev = dets.clientY;
        circleMouseFollower(xscale, yscale);
    });
    timeout = setTimeout(function(){
        document.querySelector('#minicircle').style.transform =`translate(${dets.clientX}px,${dets.clientY}px) scale(1,1) `
    },100)
}
circleSqueeze();
function firstPageAnimation(){
    var tl = gsap.timeline();
    tl.from("#nav",{
        y: '-10',
        opacity: 0,
        duration: 2,
        ease:Expo.easeInOut
    })
    .to(".boundingelem",{
        y:0,
        duration:2,
        ease:Expo.easeInOut,
        stagger:.2,
        delay:-1
    })
    .from("#herofooter",{
        y:-10,
        opacity:0,
        duration:1.5,
        ease:Expo.easeInOut,
        delay:-1
    })

}

function circleMouseFollower(xscale,yscale){
    window.addEventListener("mousemove",function(dets){
       document.querySelector('#minicircle').style.transform =`translate(${dets.clientX}px,${dets.clientY}px) scale(${xscale},${yscale}) `
    })
}

circleSqueeze();
firstPageAnimation();
 circleMouseFollower();

 //teeno element ko select karo , uske baad teeno prr ekk mouse move lagao , jab mouse move kare toh ye pta karo ki mouse kaha prr hai, jiska mtlb ki mousse ki x and y position pta karo mouse ki x y position ke refrence lekar voh image ko show karo or uss image ko move karo , orr jaise jaise mouse move kare img ko rotate karo orr speed badhe toh waise waise rotation bhi tez karte jao
 document.querySelectorAll(".elem").forEach(function (elem) {
  var rotate = 0;
  var diffrot = 0;
    elem.addEventListener("mousemove", function(dets){
        var diff = dets.clientY - elem.getBoundingClientRect().top;
        diffrot = dets.clientX - rotate;
        rotate = dets.clientX;
      gsap.to(elem.querySelector("img"), {
        opacity: 1,
        ease: Power1,
        top:diff,
        left:dets.clientX,
        rotate:gsap.utils.clamp(-50,50,diffrot)
      });
    });
    elem.addEventListener("mouseleave", function(){
       
      gsap.to(elem.querySelector("img"), {
        opacity: 0,
        ease: Power1,
        
      });
    });
  
});
