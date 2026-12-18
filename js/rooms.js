// 花玄庵 お部屋ページ: ギャラリー写真の切替
document.querySelectorAll("[data-gallery]").forEach(function(g){
  var main=g.querySelector(".main img"),cap=g.querySelector("[data-cap]");
  g.querySelectorAll(".thumbs button").forEach(function(btn){
    btn.setAttribute("aria-label","写真："+btn.dataset.cap);
    btn.addEventListener("click",function(){
      main.src=btn.dataset.src;main.alt=btn.dataset.alt;cap.textContent=btn.dataset.cap;
      g.querySelectorAll(".thumbs button").forEach(function(b){b.setAttribute("aria-pressed","false")});
      btn.setAttribute("aria-pressed","true");
    });
  });
});
