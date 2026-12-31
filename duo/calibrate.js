// Sets the pixel density with a bank card (85.6 x 54 mm). Plain old JavaScript, because
// the picture version for old iPads uses it too. The choice stays in the browser.
window.YMKRuler={
  saved:function(){ try { return Number(localStorage.getItem('ymk-ppi')) || 0; } catch (e) { return 0; } },
  save:function(ppi){ try { localStorage.setItem('ymk-ppi',ppi); } catch (e) {} },
  // The size in centimetres, "actual" only once the density is certain.
  label:function(cm,percent,certain){
    var size=cm[0].toFixed(1)+' × '+cm[1].toFixed(1)+' 公分';
    return percent<100 ? '實際的 '+percent+'%' : certain ? '實際大小 '+size : '應為 '+size+'，請先校正';
  },
  open:function(ppi,done){
    var box=document.createElement('div');
    box.id='ruler';
    box.style.cssText='position:fixed;top:0;left:0;width:100%;height:100%;z-index:99999;background:#111;color:#fff;font:16px/1.5 -apple-system,sans-serif;text-align:center';
    box.innerHTML='<p style="margin:0;padding:36px 20px 24px">把信用卡或悠遊卡平放在框上，按 − 或 ＋，調到和卡片一樣寬</p>'+
      '<div style="margin:0 auto;box-sizing:border-box;border:2px solid #f23b77;background:#333;border-radius:12px"></div>'+
      '<p style="margin:0;padding:24px 0">'+['−','＋','完成','取消'].map(function(name){
        return '<button style="display:inline-block;min-width:76px;height:52px;margin:0 6px;border:0;border-radius:12px;background:'+(name==='完成'?'#f23b77':'#444')+';color:#fff;font:inherit;-webkit-appearance:none">'+name+'</button>';
      }).join('')+'</p>';
    document.body.appendChild(box);
    var card=box.children[1], buttons=box.getElementsByTagName('button');
    function draw(){ card.style.width=85.6/25.4*ppi/2+'px'; card.style.height=54/25.4*ppi/2+'px'; }
    function step(by){ return function(){ ppi=Math.max(100,Math.min(600,ppi+by)); draw(); }; }
    function close(){ box.parentNode.removeChild(box); }
    buttons[0].onclick=step(-2); buttons[1].onclick=step(2);
    buttons[2].onclick=function(){ window.YMKRuler.save(ppi); close(); done(ppi); };
    buttons[3].onclick=close;
    draw();
  }
};
