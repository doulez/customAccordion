const itemGroup = document.querySelectorAll('.question-item');
itemGroup.forEach((item)=>{
    const buttonActive = item.querySelector('.question-open');
    const answer = item.querySelector('.question-answer');

    buttonActive.addEventListener('click',()=>{
        answer.classList.toggle('question-answer--visible');
        buttonActive.classList.toggle('question-open--activeChevron')
    })

    document.addEventListener('click',  e => {
    if(e.target !== buttonActive){
        answer.classList.remove('question-answer--visible')
        buttonActive.classList.remove('question-open--activeChevron')
    }
})

document.addEventListener('keydown',function(e){
    if(e.key === 'Tab' || e.key === 'Escape'){
        buttonActive.classList.remove('question-open--activeChevron')
        answer.classList.remove('question-answer--visible')
    }
})
})