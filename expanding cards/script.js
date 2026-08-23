const panels = document.querySelectorAll('panel')

panels.forEach( panels  => {
    panels.addEventListener(click , () => 
        removeactiveclass()
        panel.classlistadd('active')
)}


)

function removeactiveclass(){
    panels.forEach(panel => {
        panel.classlistremove('active')
        
    });
}