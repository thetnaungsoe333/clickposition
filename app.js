// UI
let getsmallcolor = document.getElementById('smallcolor'),
    getmediumcolor = document.getElementById('mediumcolor'),
    getlargecolor = document.getElementById('largecolor');

const getmap = document.querySelector('.map-container');

var circleidx = 0; 

getmap.addEventListener('click',function(e){
    // console.log('i am working');        // i am working

    // console.log(e.target);      // <div class="map-container">

    circleidx++;
    // console.log(circleidx);     // 

    if(e.target.classList.contains('map-container')){
        // console.log('yes, i am in map area');

        const offx = e.offsetX;
        const offy = e.offsetY;
        // console.log(offx,offy);     // 285 147

        const newspan = document.createElement('span');
        newspan.classList.add('circle');
        newspan.id = circleidx;

        newspan.style.left = `${offx}px`;
        newspan.style.top = `${offy}px`;

        // console.log(newspan);       // <span id="10" class="circle">

        if(getsmallcolor.selectedIndex > 0 && getmediumcolor.selectedIndex > 0 && getlargecolor.selectedIndex > 0){
            newspan.style.setProperty('--small-color',getsmallcolor.value);
            newspan.style.setProperty('--medium-color',getmediumcolor.value);
            newspan.style.setProperty('--large-color',getlargecolor.value);
        }

        this.appendChild(newspan);
    }

});

