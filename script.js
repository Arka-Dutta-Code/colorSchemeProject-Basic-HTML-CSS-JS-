const btns = document.querySelectorAll('.btn')
const body = document.querySelector('body')

btns.forEach((button)=>{
//  console.log(button);
 button.addEventListener('click',function(e){
    console.log(e);
    console.log(e.target);
    if(e.target.id === 'grey'){
        body.style.backgroundColor = e.target.id
    }
    if(e.target.id === 'blue'){
        body.style.backgroundColor = e.target.id
    }
    if(e.target.id === 'red'){
        body.style.backgroundColor = e.target.id
    }
    if(e.target.id === 'black'){
        body.style.backgroundColor = e.target.id
    }
    
 })
})
