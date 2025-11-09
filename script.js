document.addEventListener('DOMContentLoaded',()=>{
    //Togle variables
    const btn_toggle_perfil = document.querySelector(".toggle-perfil")
    const btn_toggle_habilidades = document.querySelector(".toggle-habilidades")
    const div_btn_toggle_perfil = document.querySelector(".toggle-perfil-d")
    const div_toggle_habilidades = document.querySelector(".toggle-habilidades-d")
    //toggle perfil
        btn_toggle_perfil.addEventListener("click",() =>{
        div_btn_toggle_perfil.classList.toggle("hide")
    })
    // Toggle habilidades
        btn_toggle_habilidades.addEventListener("click", () =>{
        div_toggle_habilidades.classList.toggle("hide")

    })
     //Lista habilidades default
     let lista_habilidades = ["Empatia","Creativa"]

     // Renderizar la lista de habilidades default
      const ul_habilidades = document.querySelector("#lista-habilidades")
      lista_habilidades.forEach((habilidad)=>{
        let li = document.createElement("li")
        li.classList.add("resaltado")
        li.textContent = habilidad
        ul_habilidades.appendChild(li)
    })

    //Agregar habilidades
    const input_habilidad = document.querySelector(".input-habilidad")
    const btn_agregar_habilidad = document.querySelector(".agregar-habilidad")

    btn_agregar_habilidad.addEventListener("click",()=>{
        const habilidad = input_habilidad.value
        // Validacion para que no se ingresen vacios
        if (!habilidad.trim()){
            alert("Entrada no valida")
            return
        }
        let li = document.createElement("li")
        li.classList.add("resaltado")
        li.textContent = habilidad
        ul_habilidades.appendChild(li)
        input_habilidad.value = ""
    })

    // Toggle tema
    const btn_toggle_tema = document.querySelector(".toggle-tema")
    const contenedor_principal = document.querySelector("#contenedor-principal")
    btn_toggle_tema.addEventListener("click",()=>{
        contenedor_principal.classList.toggle("dark-theme")
        tema_actual = btn_toggle_tema.textContent
        btn_toggle_tema.textContent = tema_actual=="Oscuro"?"Claro":"Oscuro"
    })
})

