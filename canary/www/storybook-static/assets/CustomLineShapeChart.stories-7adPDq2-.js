import{R as t}from"./iframe-b3c8XMiK.js";import{R as D,l as p}from"./zIndexSlice-DqdzlU5T.js";import{L as v}from"./LineChartArgs-BLaR67-W.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-C55SlqQO.js";import{C as M}from"./CartesianGrid-BzQx72Q_.js";import{X as $}from"./XAxis-Hr2Wlf_k.js";import{Y as I}from"./YAxis-BoBw0C8L.js";import{L as O}from"./Legend-D2TUE6PK.js";import{T as W}from"./Tooltip-pWxB3XT3.js";import{L as f}from"./Line-ooO-JtJy.js";import{C as X}from"./Curve-BcRsX9aD.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DyuGKWBj.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BYJPbco8.js";import"./index-NGkegpS8.js";import"./index-CYp_lvou.js";import"./RechartsWrapper-Cf3noB5M.js";import"./axisSelectors-BRgO3YR_.js";import"./viewport-BqJNacLo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CyNuLLO6.js";import"./index-DvrCbR8Y.js";import"./renderedTicksSlice-BvBH3O9d.js";import"./index-Dsl9G0jq.js";import"./fillDefinitions-CZEHbT0u.js";import"./CartesianChart-4MvSQ8El.js";import"./chartDataContext-Cm78dVAo.js";import"./CategoricalChart-C22DGL23.js";import"./getTicks-DRkDubB9.js";import"./Text-DrakllfA.js";import"./ZIndexLayer-cIKW-WSg.js";import"./CartesianAxis-YBQaZJKr.js";import"./tags-1ets24TJ.js";import"./Layer-C3VZPYIO.js";import"./Label-3bc6Oc_9.js";import"./types-B3sod7lZ.js";import"./zoomAnimationRegistry-Jj4-I-0z.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-DeX7mcqx.js";import"./symbol-AoOBQK-S.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useAnimationId-DZEWFIWf.js";import"./Cross-2xGpdQ1v.js";import"./Rectangle-BC9jsPZ2.js";import"./util-Dxo8gN5i.js";import"./Sector-A789gQFm.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-Cqo59t8y.js";import"./ActivePoints-DqpUZwx8.js";import"./Dot-CCDALo2-.js";import"./activeStyles-DOIDaLfL.js";import"./ErrorBarContext-WyeJqkv9.js";import"./SetGraphicalItem-B2HacDrs.js";import"./useIsDotOffScreen-D_ZC534y.js";import"./ActiveShapeUtils-DYTQSw2y.js";import"./useEffectiveDataKey-BPvE9sCH.js";import"./step-De5UXAZU.js";const Ht={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let i=1,S=m.length;i<S;++i){let b=0;const r=m[i-1],a=m[i];if(p(r.x)&&p(r.y)&&p(a.x)&&p(a.y)){let e=Math.abs(r.x-a.x);const g=(a.x-r.x)/e,u=(a.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${i}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},s={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Jt=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
}`,...(E=(x=s.parameters)==null?void 0:x.docs)==null?void 0:E.source}}};export{s as CustomLineShapeChart,Jt as __namedExportsOrder,Ht as default};
