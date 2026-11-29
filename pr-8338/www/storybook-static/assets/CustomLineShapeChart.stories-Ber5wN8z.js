import{R as t}from"./iframe-DfSnZvuz.js";import{R as D,l as p}from"./zIndexSlice-DurhdZTT.js";import{L as v}from"./LineChartArgs-C6kzjQAk.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-BziU_c-I.js";import{C as M}from"./CartesianGrid-DotKRFMR.js";import{X as $}from"./XAxis-OD8l1KYP.js";import{Y as I}from"./YAxis-DLWMwNMW.js";import{L as O}from"./Legend-BXicRdoM.js";import{T as W}from"./Tooltip-CFfiyeYL.js";import{L as f}from"./Line-C-Qrs3iR.js";import{C as X}from"./Curve-BO_C5kan.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dvw24XjR.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-BieXJFIZ.js";import"./index-BMXxWAp8.js";import"./index-CzLjO5NR.js";import"./RechartsWrapper-CJ2HrhZ4.js";import"./axisSelectors-D5wubfzI.js";import"./polarAxisSelectors-C0Yk5CNd.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Q01JIjvs.js";import"./index-CcJVkiYx.js";import"./index-CGWrVlCd.js";import"./renderedTicksSlice-VvBzwVKH.js";import"./index-B9mWq4io.js";import"./fillDefinitions-X7OEgOmG.js";import"./CartesianChart-DzAxZRQI.js";import"./chartDataContext-C7yJWCEM.js";import"./CategoricalChart-BCsSt40e.js";import"./CartesianAxis-CBlfC8_C.js";import"./Layer-B-unh7Kl.js";import"./Text-BE5iEJF9.js";import"./ZIndexLayer-DtkhB6nX.js";import"./Label-3pb1MKpo.js";import"./types-Dn5bkPEL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-CYYvGMRm.js";import"./symbol-5uIg1SL5.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BBJdxyrj.js";import"./uniqBy-WG6Jcx-m.js";import"./iteratee-CokmgVZA.js";import"./isArguments-yB-y1yaH.js";import"./useAnimationId-7U84hqlj.js";import"./Cross-DEVvgEMm.js";import"./Rectangle-BOspgjqG.js";import"./util-Dxo8gN5i.js";import"./Sector-BjaWVmPV.js";import"./getRadiusAndStrokeWidthFromDot-_TrPRMVh.js";import"./dataEntryStyles-Dvfl961h.js";import"./ActivePoints-CKTK2rKr.js";import"./Dot-DurokvX_.js";import"./activeStyles-CyR7j75i.js";import"./ErrorBarContext-BhdHzI23.js";import"./SetGraphicalItem-Bhb7bUO5.js";import"./ActiveShapeUtils-D-aCjSw5.js";import"./useEffectiveDataKey-W_yl2y27.js";import"./step-DVr4hcMm.js";const zt={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let i=1,S=m.length;i<S;++i){let b=0;const r=m[i-1],a=m[i];if(p(r.x)&&p(r.y)&&p(a.x)&&p(a.y)){let e=Math.abs(r.x-a.x);const g=(a.x-r.x)/e,u=(a.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${i}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},s={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Ht=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
}`,...(E=(x=s.parameters)==null?void 0:x.docs)==null?void 0:E.source}}};export{s as CustomLineShapeChart,Ht as __namedExportsOrder,zt as default};
