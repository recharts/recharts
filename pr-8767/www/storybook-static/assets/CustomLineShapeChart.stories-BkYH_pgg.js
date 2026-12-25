import{R as t}from"./iframe-CG42zXph.js";import{R as D,l as s}from"./zIndexSlice-D3VpAw2w.js";import{L as v}from"./LineChartArgs-BLaR67-W.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-CoAS7qMM.js";import{C as M}from"./CartesianGrid-C-tPqMS3.js";import{X as $}from"./XAxis-xsM7SUYv.js";import{Y as I}from"./YAxis-BzGg-Aqd.js";import{L as O}from"./Legend-Cv1ndkDV.js";import{T as W}from"./Tooltip-PbFBWwLE.js";import{L as f}from"./Line-CVbaV2LQ.js";import{C as X}from"./Curve-B_yZBZuh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DDbxfic6.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BA9KyYUv.js";import"./index-TV_fQNAi.js";import"./index-DyFkLGmD.js";import"./RechartsWrapper-IKaMXkSF.js";import"./axisSelectors-sMGZ42iZ.js";import"./polarAxisSelectors-wvOrxu0x.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Bx3974Ev.js";import"./index-PrtuQCyE.js";import"./renderedTicksSlice-CBXinj1V.js";import"./index-C7se6jAF.js";import"./fillDefinitions-BZtx9mgN.js";import"./CartesianChart-GXh26QHF.js";import"./chartDataContext-DhmJGhzo.js";import"./CategoricalChart-Cpf25_iU.js";import"./CartesianAxis-CZ3J3hR9.js";import"./tags-1ets24TJ.js";import"./Layer-C8_o6RJq.js";import"./Text-CVOFOoEG.js";import"./ZIndexLayer-D4qvyO_u.js";import"./Label-CUniXOO8.js";import"./types-kJIvYfhP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-DGk4kua_.js";import"./symbol-u3As93ID.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useAnimationId-DyR_GgL-.js";import"./Cross-B8pANlgi.js";import"./Rectangle-BPT7PFgp.js";import"./util-Dxo8gN5i.js";import"./Sector-DvjDHti_.js";import"./useIsDotOffScreen-VA7vFFr1.js";import"./dataEntryStyles-CIwDXJ8V.js";import"./ActivePoints-69W1tW1o.js";import"./Dot-BlYY5sge.js";import"./activeStyles-B52t0XVA.js";import"./ErrorBarContext-CEsKMwmw.js";import"./SetGraphicalItem-BRGnYqqr.js";import"./ActiveShapeUtils-DujITbce.js";import"./useEffectiveDataKey-PNWmVvgl.js";import"./step-CKPRYUqd.js";const Nt={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let a=1,S=m.length;a<S;++a){let b=0;const r=m[a-1],i=m[a];if(s(r.x)&&s(r.y)&&s(i.x)&&s(i.y)){let e=Math.abs(r.x-i.x);const g=(i.x-r.x)/e,u=(i.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${a}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},p={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},qt=["CustomLineShapeChart"];var L,x,E;p.parameters={...p.parameters,docs:{...(L=p.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <ResponsiveContainer width="100%" height="100%">
        <LineChart {...args}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Legend />
          <Tooltip cursor={{
          stroke: 'gold',
          strokeWidth: 2
        }} defaultIndex={3} />
          <Line type="linear" dataKey="pv" stroke="#8884d8" activeDot={{
          r: 8
        }} shape={(payload: CurveProps) => <CustomLineShapeProps {...payload} tick={<circle r={5} fill="currentColor" />} />} />
          <Line type="linear" dataKey="uv" stroke="#82ca9d" shape={(payload: CurveProps) => <CustomLineShapeProps {...payload} tick={<rect x={-5} y={-5} width={10} height={10} fill="currentColor" />} />} />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(LineChartArgs),
    width: 500,
    height: 300,
    data: pageData,
    margin: {
      top: 5,
      right: 30,
      left: 20,
      bottom: 5
    }
  }
}`,...(E=(x=p.parameters)==null?void 0:x.docs)==null?void 0:E.source}}};export{p as CustomLineShapeChart,qt as __namedExportsOrder,Nt as default};
