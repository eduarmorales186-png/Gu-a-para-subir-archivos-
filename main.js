// --------------------- 3- INICIO Configuración de Service workers---------------------------------------------------
if('serviceWorker' in navigator){
    console.log('Puedes usar los Service Workers del navegador ');
    navigator.serviceWorker.register('./sw.js') //Instala la extensión Live Server desde el marketplace.
                           .then(res => console.log('El ServiceWorker se encuentra funcionando', res))
                           .catch(err => console.log('El serviceWorker presenta fallos', err))
}else{
    console.log('NO PUEDES USAR los Service workers del navegador');
}

// --------------------- FIN Configuración de Service workers---------------------------------------------------

// --------------------- SCROLL SUAVIZADO---------------------------------------------------
$(document).ready(function(){ //Se asegura de que el código dentro de la función se ejecute 
    //solo después de que el documento HTML se haya cargado completamente.
    
    $("#menu a").click(function(e){ //Establece un manejador de eventos para los enlaces (<a>) 
        //que están dentro de un elemento con el ID menu. Es decir, cada vez que se hace clic 
        //en alguno de esos enlaces, se ejecuta la función.
        
        e.preventDefault(); //Previene que la pagina se recargue para mostrar el contenido

        $("html, body").animate({ //Inicia una animación para mover el scroll de la página.
            scrollTop:$($(this).attr('href')).offset().top //La página se desplaza suavemente hacia la sección vinculada al enlace que se hizo clic.
        });
        return false;
    })
});

/*Notas:
$(this).attr('href'): Obtiene el valor del atributo href del enlace.
$($(this).attr('href')): Selecciona el elemento en el DOM cuyo ID coincide con el valor de href.
.offset().top: Obtiene la posición vertical de ese elemento desde la parte superior de la página.

Los Service Workers requieren que tu sitio web sea servido desde un protocolo seguro, 
como https o http (cuando se trabaja en un entorno local). 
Si estás ejecutando tu archivo directamente desde el sistema de archivos (protocolo file://), 
no se puede registrar el Service Worker, lo que genera el error The URL protocol of the current 
origin ('null') is not supported.
*/