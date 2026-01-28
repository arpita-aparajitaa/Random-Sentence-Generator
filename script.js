var btn=document.querySelector('button')
var main=document.querySelector('main')

var arr=['Hey! I am Arpita😁','We love shreyians🦁','Js ki jay🙇‍♀️','Hahahhahahahaha😆','Huihuihuihui😝','Keep Growing👍']

btn.addEventListener('click',function(){
    var h1=document.createElement('h1')
    var a=Math.floor(Math.random()*arr.length)
    var x=Math.floor(Math.random()*100)
    var y=Math.floor(Math.random()*100)
    var rot=Math.floor(Math.random()*360)
    var scl=Math.floor(Math.random()*3)
    var c1=Math.floor(Math.random()*256)
    var c2=Math.floor(Math.random()*256)
    var c3=Math.floor(Math.random()*256)

    var t1=Math.floor(Math.random()*256)
    var t2=Math.floor(Math.random()*256)
    var t3=Math.floor(Math.random()*256)

     
    
     
    h1.innerHTML=arr[a]
    h1.style.position='absolute'
    h1.style.left=x+'%'
    h1.style.top=y+'%'
    h1.style.rotate=rot+'deg'
    h1.style.scale=scl

    h1.style.backgroundColor=`rgb(${c1},${c2},${c3})`
    h1.style.color=`rgb(${t1},${t2},${t3})`

    main.appendChild(h1)

})