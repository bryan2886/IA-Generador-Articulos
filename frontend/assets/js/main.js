
   window.addEventListener("load", () => {
    let inputContainer = document.querySelector(".input_container");
    let inputWrite = document.querySelector(".input_write");

    //hacer focus en el input
    inputWrite.focus();

    //crear evento de pulsar teclas
    inputWrite.addEventListener("keydown", (e) => {
        if (
        e.key == "Enter" ||
        (e.key === " " && inputWrite.innerText.trim() != "")
        ) {
        e.preventDefault();
        createTag(inputWrite.innerText.trim());

        inputWrite.innerText = "";
        }
    });


    function createTag(tex) {
        inputWrite.remove();

        //añadir tags
        inputContainer.innerHTML += `<div class="input_tag">
                                <p class="tag_text">${tex}</p>
                                <i class="fa-solid fa-xmark"></i>
                            </div>`;
         inputContainer.appendChild(inputWrite);  
         inputWrite.focus();    
         removeTags()              
    }

    function removeTags(){
        let inputTagas = document.querySelectorAll(".input_tag")
        inputTagas.forEach(inputTag =>{
            let btnDelete = inputTag.lastElementChild;
            btnDelete.addEventListener("click",()=>{
                inputTag.remove()
            })
        })
    }

    //generar texto con IA
    const btnGenerate = document.querySelector("#btn-generate");
    const resultBox = document.querySelector("#generated-text");

    btnGenerate.addEventListener("click",async()=>{     
        const tags = [...document.querySelectorAll(".tag_text")].map(t=>t.innerText);
        if(tags.length === 0 ){
            resultBox.innerText = "debes añadir alguna etiqueta";
            return true;
        }
        btnGenerate.disabled = true
        btnGenerate.style.display = "none";

        resultBox.innerText = "Generando texto..."

        try{
            const res  = await fetch("http://localhost:3000/generate",{
                method: "POST",
                headers:{"Content-Type":"application/json"},
                body:JSON.stringify({tags})
            });


            const data = await res.json();
            resultBox.innerText = data.text;

            btnGenerate.disabled = false
            btnGenerate.style.display = "block";

        }catch(error){
            resultBox.innerText = "Error al generar el texto"
            btnGenerate.disabled = false
            btnGenerate.style.display = "block";

        }
    });
    });
