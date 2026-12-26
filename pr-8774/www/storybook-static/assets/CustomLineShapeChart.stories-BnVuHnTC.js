import{R as t}from"./iframe-B0vB2GFr.js";import{R as D,l as p}from"./zIndexSlice-8LVCbFld.js";import{L as v}from"./LineChartArgs-BLaR67-W.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-CxvG47qr.js";import{C as M}from"./CartesianGrid-DcmIV-J_.js";import{X as $}from"./XAxis-BaF5Yvee.js";import{Y as I}from"./YAxis-D4Y-01BW.js";import{L as O}from"./Legend-BM7VHsQ9.js";import{T as W}from"./Tooltip-vAZ2YRJG.js";import{L as f}from"./Line-XqeX0g8z.js";import{C as X}from"./Curve-B6uB1pSX.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CVy6H5Mt.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C4TS4EUA.js";import"./index-BpTV6Z6e.js";import"./index-B-gE_MHi.js";import"./RechartsWrapper-D1pwYSxC.js";import"./axisSelectors-Bx73eD81.js";import"./polarAxisSelectors-xYgq6_b8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CCAJ90hN.js";import"./index-C-hg7tso.js";import"./renderedTicksSlice-B1acdyka.js";import"./index-CS3JiSPA.js";import"./fillDefinitions-DFB8gCl-.js";import"./CartesianChart-C7lOCfkD.js";import"./chartDataContext-DMfgXr4D.js";import"./CategoricalChart-C8vDCul_.js";import"./CartesianAxis-D_P_kF_d.js";import"./tags-1ets24TJ.js";import"./Layer-EI-c3BN7.js";import"./Text-BJPWTulq.js";import"./ZIndexLayer-Dwo66ks6.js";import"./Label-Y7ntQSZI.js";import"./types-f5CHZZse.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BxpefH4i.js";import"./symbol-BaVgvfVY.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useAnimationId-CDFZrKwl.js";import"./Cross-CAWL-t6W.js";import"./Rectangle-C27-dppe.js";import"./util-Dxo8gN5i.js";import"./Sector-b1xX9ziQ.js";import"./once-Cymp7K-m.js";import"./zoomAnimationRegistry-D8HdMfk2.js";import"./dataEntryStyles-ArRJ0hqR.js";import"./ActivePoints-BDbv6h-5.js";import"./Dot-G8z0diYH.js";import"./activeStyles-CZHp5ANF.js";import"./ErrorBarContext-CLtQNq9r.js";import"./SetGraphicalItem-Ctw_26P0.js";import"./useIsDotOffScreen-DiaH4ay3.js";import"./ActiveShapeUtils-I0cOe8uZ.js";import"./useEffectiveDataKey-CZ60B-aK.js";import"./step-D8zVBPrS.js";const zt={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let i=1,S=m.length;i<S;++i){let b=0;const r=m[i-1],a=m[i];if(p(r.x)&&p(r.y)&&p(a.x)&&p(a.y)){let e=Math.abs(r.x-a.x);const g=(a.x-r.x)/e,u=(a.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${i}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},s={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Ht=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
