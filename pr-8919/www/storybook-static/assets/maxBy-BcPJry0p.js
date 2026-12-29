function u(n,f){if(n.length===0)return;let l=n[0],a=-1/0;for(let e=0;e<n.length;e++){const t=n[e],r=f(t,e,n);if(Number.isNaN(r))return t;r>a&&(a=r,l=t)}return l}export{u as m};
