const buttons = document.querySelectorAll("header nav button");
const sections = document.querySelectorAll("section");

function mostrarSeccion(seccionId){
  sections.forEach(sec=>sec.classList.remove("active"));
  document.getElementById(seccionId).classList.add("active");
}

buttons.forEach(btn=>{
  btn.addEventListener("click",()=>{
    mostrarSeccion(btn.dataset.section);
    buttons.forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
  });
});

document.getElementById("btn-productos").addEventListener("click",()=>{
  mostrarSeccion("productos");
  buttons.forEach(b=>b.classList.remove("active"));
  document.querySelector('button[data-section="productos"]').classList.add("active");
  document.getElementById("productos").scrollIntoView({behavior:"smooth"});
});

const btnCarrito=document.getElementById("btn-carrito");
const carrito=document.getElementById("carrito");
const cerrarCarrito=document.getElementById("cerrar-carrito");
const contadorCarrito=document.getElementById("contador-carrito");
const listaCarrito=document.getElementById("lista-carrito");
const total=document.getElementById("total");
const inputNombre=document.getElementById("nombre-cliente");
const linkWhatsapp=document.getElementById("link-whatsapp");
let carritoItems=[];

btnCarrito.addEventListener("click",()=>carrito.classList.toggle("show"));
cerrarCarrito.addEventListener("click",()=>carrito.classList.remove("show"));

document.querySelectorAll(".add-to-cart").forEach(btn=>{
  btn.addEventListener("click",()=>{
    const producto=btn.dataset.product;
    const precio=parseInt(btn.dataset.price);
    carritoItems.push({producto,precio});
    actualizarCarrito();
  });
});

document.getElementById("vaciar-carrito").addEventListener("click",()=>{
  carritoItems=[];
  actualizarCarrito();
});

linkWhatsapp.addEventListener("click",(e)=>{
  e.preventDefault();
  if(carritoItems.length===0){alert("Tu carrito está vacío 😅");return;}
  const nombreCliente=inputNombre.value.trim();
  if(!nombreCliente){alert("Necesitamos tu nombre y apellido para continuar.");return;}
  const telefono="5493415318922";
  let mensaje=`Hola! Soy ${nombreCliente}.\nQuiero hacer este pedido:\n`;
  let totalCompra=0;
  carritoItems.forEach(item=>{
    mensaje+=`- ${item.producto} : $${item.precio}\n`;
    totalCompra+=item.precio;
  });
  mensaje+=`Total: $${totalCompra}`;
  const url=`https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
  window.open(url,"_blank");
});

function actualizarCarrito(){
  listaCarrito.innerHTML="";
  let suma=0;
  carritoItems.forEach(item=>{
    const li=document.createElement("li");
    li.textContent=`${item.producto} - $${item.precio}`;
    listaCarrito.appendChild(li);
    suma+=item.precio;
  });
  total.textContent=`Total: $${suma}`;
  if(carritoItems.length>0){
    contadorCarrito.style.display="inline-block";
    contadorCarrito.textContent=carritoItems.length;
  }else{
    contadorCarrito.style.display="none";
  }
}
