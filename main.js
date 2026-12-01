(function(){var b=document.querySelector(".burger"),n=document.getElementById("navlinks");if(!b||!n){return;}
b.addEventListener("click",function(){var o=n.classList.toggle("open");b.setAttribute("aria-expanded",o?"true":"false");b.textContent=o?"✕":"☰";document.documentElement.style.overflow=o?"hidden":"";});
n.addEventListener("click",function(e){if(e.target.tagName==="A"){n.classList.remove("open");b.setAttribute("aria-expanded","false");b.textContent="☰";document.documentElement.style.overflow="";}});})();
