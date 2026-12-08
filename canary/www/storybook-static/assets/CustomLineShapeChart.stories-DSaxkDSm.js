import{R as t}from"./iframe-CYFIe4tD.js";import{R as D,l as p}from"./zIndexSlice-CG0sX3ml.js";import{L as v}from"./LineChartArgs-RxgmzGgS.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-CosKfb0m.js";import{C as M}from"./CartesianGrid-BTEQ-I1a.js";import{X as $}from"./XAxis-DHg6i2A6.js";import{Y as I}from"./YAxis-Bm21HY7j.js";import{L as O}from"./Legend-DaZIte9V.js";import{T as W}from"./Tooltip-Cp-W9H4j.js";import{L as f}from"./Line-PN6vCwEa.js";import{C as X}from"./Curve-C4Nk2vOm.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bvf6u4iH.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DrW3OAnX.js";import"./index-COlaV7qw.js";import"./index-CeI8faIb.js";import"./RechartsWrapper-OqCLKgkx.js";import"./axisSelectors-CpdLDc9O.js";import"./polarAxisSelectors-Bj_8FJXQ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-deHUUNdh.js";import"./index-DSJqWiA3.js";import"./index-C5jcEFJF.js";import"./renderedTicksSlice-FSWJsOHy.js";import"./index-DGj9hRG8.js";import"./fillDefinitions-BS2X8NWF.js";import"./CartesianChart-BqWt0n-0.js";import"./chartDataContext-DqyrBkFh.js";import"./CategoricalChart-DdlM8oa0.js";import"./CartesianAxis-7r4NeN9o.js";import"./Layer-B4y4v-ZT.js";import"./Text-BjgIYOV_.js";import"./ZIndexLayer-B4qIKRtR.js";import"./Label-3IqGK7iD.js";import"./types-h62VxKLy.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-DgVjYQY9.js";import"./symbol-DjBchws_.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CRl8ns2m.js";import"./uniqBy-Ch__f63A.js";import"./iteratee-CnVOQp-0.js";import"./isArguments-27s-kCU1.js";import"./useAnimationId-CpBPCky0.js";import"./Cross-BFO4Baiq.js";import"./Rectangle-BD4S1DL_.js";import"./util-Dxo8gN5i.js";import"./Sector-CTwnqqwp.js";import"./getRadiusAndStrokeWidthFromDot-DgLAOOqQ.js";import"./useZoomAwareAnimation-mKMQigYm.js";import"./dataEntryStyles-CrwY52iw.js";import"./ActivePoints-CzeLxKUg.js";import"./Dot-W80qS6Gd.js";import"./activeStyles-DHQEIbpQ.js";import"./ErrorBarContext-BRn8ClLC.js";import"./SetGraphicalItem-IuE7p9i9.js";import"./ActiveShapeUtils-DctCeBwj.js";import"./useEffectiveDataKey-D-Yp8UKF.js";import"./step-D2zlqB9u.js";const zt={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let i=1,S=m.length;i<S;++i){let b=0;const r=m[i-1],a=m[i];if(p(r.x)&&p(r.y)&&p(a.x)&&p(a.y)){let e=Math.abs(r.x-a.x);const g=(a.x-r.x)/e,u=(a.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${i}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},s={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Ht=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
