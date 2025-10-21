// Catálogo de teléfonos celulares — con enlaces de compra

const telefonos = [
  {
    nombre: "iPhone 15 Rosa",
    descripcion: "Pantalla Super Retina XDR de 6.1”, chip A16 Bionic, cámara dual de 48 MP.",
    precio: 999.99,
    imagen: "imagenes/cel1.jpg",
    link: "https://www.apple.com/mx/iphone-15/" // 🔗 Link de compra
  },
  {
    nombre: "Samsung Galaxy A35 5G",
    descripcion: "Pantalla AMOLED 6.6” 120Hz, cámara 50 MP, batería de 5000 mAh y conectividad 5G.",
    precio: 549.99,
    imagen: "imagenes/cel2.jpeg",
    link: "https://www.walmart.com.mx/ip/smartphone-samsung-galaxy-a35-5g-amarillo-128gb-desbloquedado/00880609551445?srsltid=AfmBOopL-GFnAVwG5ka2Knd2XpDVxSncniLnnGnpHZppFVGPIpeDUKbdfPo/"
  },
  {
    nombre: "iPhone 16 Negro Plus",
    descripcion: "Pantalla Super Retina XDR de 6.7”, chip A17 Pro, cuerpo de titanio, cámara Pro de 48 MP.",
    precio: 1199.99,
    imagen: "imagenes/cel3.avif",
    link: "https://www.apple.com/mx/iphone-16-pro/"
  },
  {
    nombre: "Samsung Galaxy A05 (64 GB)",
    descripcion: "Pantalla de 6.7”, procesador Octa-Core, cámara doble de 50 MP y batería de larga duración.",
    precio: 349.99,
    imagen: "imagenes/cel4.webp",
    link: "https://www.tecniquero.com.mx/products/samsung-a05-64gb-4-ram?variant=46959756345596&country=MX&currency=MXN&utm_medium=product_sync&utm_source=google&utm_content=sag_organic&utm_campaign=sag_organic&srsltid=AfmBOoqQ5ntBQ09DlmaJT4HD4Ta7Ae32viFazC8icJAv9TMoimXmzR5ZyYI"
  },
  {
    nombre: "Huawei 12 SE Verde",
    descripcion: "Pantalla OLED 6.6”, cámara triple de 108 MP, carga rápida de 66W, color verde esmeralda.",
    precio: 699.99,
    imagen: "imagenes/cel5.jpg",
    link: "https://consumer.huawei.com/mx/phones/"
  }
];

// Función para formatear el precio
function formatoPrecio(valor) {
  return valor.toLocaleString("es-MX", {
    style: "currency",
    currency: "USD"
  });
}

// Renderizar las tarjetas
const catalogo = document.getElementById("catalogo");
const plantilla = document.getElementById("tarjeta-template");

telefonos.forEach(cel => {
  const clone = plantilla.content.cloneNode(true);
  clone.querySelector(".imagen").src = cel.imagen;
  clone.querySelector(".imagen").alt = cel.nombre;
  clone.querySelector(".titulo").textContent = cel.nombre;
  clone.querySelector(".descripcion").textContent = cel.descripcion;
  clone.querySelector(".precio").textContent = formatoPrecio(cel.precio);

  const boton = clone.querySelector(".boton");
  boton.addEventListener("click", () => {
    // Redirigir a la página de compra
    window.open(cel.link, "_blank"); // abre en nueva pestaña
  });

  catalogo.appendChild(clone);
});
