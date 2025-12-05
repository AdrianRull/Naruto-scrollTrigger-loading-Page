setTimeout(function(){
    document.getElementById('loading-page').className += 'loaded'; //asigna clase, class list.add tambien sirve
    document.getElementById('loader').className += 'opzero';
    document.getElementById('lastray').className += ' finalray';
    document.body.className += 'whitebk';
    

    
}, 3000);
gsap.to('#bg',{
    scrollTrigger:{
        scrub:0.2//que dure 1seg
    },
    scale:1.5
})
gsap.to('#personaje',{
    scrollTrigger:{
        scrub:0.5
    },
    scale:0.5
})
gsap.to('#cloud_1',{
    scrollTrigger:{
        scrub:1
    },
    x:-200
})
gsap.to('#cloud_2',{
    scrollTrigger:{
        scrub:1
    },
    x:200
})
gsap.to('#text',{
    scrollTrigger:{
        scrub:1
    },
    y:500
})
