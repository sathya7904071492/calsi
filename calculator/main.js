let a = '';
let b = '';
let c = '';
let res = null;
let disp = document.getElementById('disp');

function add(x, y){ return x + y; }
function sub(x, y){ return x - y; }
function mul(x, y){ return x * y; }
function div(x, y){ 
  if (y === 0) return "Err: ÷0";
  return x / y; 
}

function operate(op, x, y){
  if(op === '+') return add(x,y);
  if(op === '-') return sub(x,y);
  if(op === '*') return mul(x,y);
  if(op === '/') return div(x,y);
}

document.querySelectorAll('button').forEach(btn => {
  btn.onclick = () => {
    let v = btn.textContent;

    if(!isNaN(v)){  // numbers
      if(c === ''){
        a += v;
        disp.textContent = a;
      } else {
        b += v;
        disp.textContent = b;
      }
    }
    else if(['+','-','*','/'].includes(v)){  // operator
      if(a !== '' && b !== ''){
        a = operate(c, +a, +b);
        disp.textContent = a;
        b = '';
      }
      c = v;
    }
    else if(v === '='){  // equals
      if(a !== '' && c !== '' && b !== ''){
        res = operate(c, +a, +b);
        if(typeof res === 'number') res = Math.round(res * 1000) / 1000;
        disp.textContent = res;
        a = res.toString();
        b = '';
        c = '';
      }
    }
    else if(v === 'C'){  // clear
      a = '';
      b = '';
      c = '';
      disp.textContent = '0';
    }
  };
});
