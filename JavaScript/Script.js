
var navbtn=document.getElementById("mynavbtn");
var desktopnav=document.getElementById("desktopnav")
navbtn.addEventListener("click",()=>{
    if(desktopnav.style.display==="flex")
    {
        desktopnav.style.display="none";
    }
    else{
        desktopnav.style.display="flex";
        desktopnav.style.flexDirection="column";
    }
    }
);
function addToCart() {
    const message = document.getElementById("cart-message");
    message.style.display = "block";

    setTimeout(() => {
        message.style.display = "none";
    }, 2000); // پیام بعد از ۲ ثانیه محو میشه
}



// checkout
function removeItem(button) {
  const item = button.parentElement;
  item.remove();
  updateTotal();
}

function updateTotal() {
  let total = 0;
  const prices = document.querySelectorAll(".cart-price");
  prices.forEach(price => {
    total += parseInt(price.textContent.replace(/[^0-9]/g, ""));
  });
  document.getElementById("total-price").textContent = total + " تومان";
}
