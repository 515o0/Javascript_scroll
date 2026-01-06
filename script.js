// JavaScript
console.log('Hello world!');

//実行する機能
// ❤︎ジャンプ用
const show = (entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {

      const heart = entry.target;

      // ジャンプ回数
      const jumps = 10;
      const keyframes = [];
      const maxHeight = 40; // 最初のジャンプの高さ(px)

      for (let i = 0; i < jumps; i++) {
        const height = maxHeight * (1 - i / jumps); // 高さを徐々に減らす
        keyframes.push({ transform: 'translateY(0)' });
        keyframes.push({ transform: `translateY(-${height}px)` });
      }
      keyframes.push({ transform: 'translateY(0)' });

      heart.animate(keyframes, {
        duration: 9000, 
        easing: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
        fill: 'forwards'
      });
    }
  });
}

// IntersectionObserverで❤︎を監視
const observer = new IntersectionObserver(show);
observer.observe(document.querySelector('#heart'));