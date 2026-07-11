/* ==========================================
   ACADEMY
========================================== */

document.addEventListener("DOMContentLoaded",()=>{

    const button=document.querySelector(".complete-button");

    if(!button) return;

    const module=button.dataset.module;

    const lesson=button.dataset.lesson;

    if(Progress.completed(module,lesson)){

        button.innerHTML="✅ Lección completada";

        button.disabled=true;

        button.classList.add("completed");

    }

    button.addEventListener("click",()=>{

        Progress.complete(module,lesson);

        button.innerHTML="✅ Lección completada";

        button.disabled=true;

        button.classList.add("completed");

    });

});