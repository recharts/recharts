import{R as t}from"./iframe-DHUvEfiU.js";import{R as D,l as s}from"./zIndexSlice-CRUSiPpQ.js";import{L as v}from"./LineChartArgs-BLaR67-W.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-BLFqCL1q.js";import{C as M}from"./CartesianGrid-CkGn_rOz.js";import{X as $}from"./XAxis-Dy7zlOTp.js";import{Y as I}from"./YAxis-6oz9ZbYn.js";import{L as O}from"./Legend-Dj5UscoQ.js";import{T as W}from"./Tooltip-DZwBm5aL.js";import{L as f}from"./Line-mB9P9btK.js";import{C as X}from"./Curve-BfgQBUjU.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C8OkRzg2.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BdAfaXNj.js";import"./index-DwqXiqkl.js";import"./index-C5rVnuy5.js";import"./RechartsWrapper-BMun2ap1.js";import"./axisSelectors-mr3hyeaa.js";import"./polarAxisSelectors-rMhi08kN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-z7jBZ-TX.js";import"./index-ByDW-Cwa.js";import"./renderedTicksSlice-CcH1j9ic.js";import"./index-Drzpzfib.js";import"./fillDefinitions-TrKvkIUK.js";import"./CartesianChart-CxrSXvz5.js";import"./chartDataContext-DP7Kv9zN.js";import"./CategoricalChart-DY0iXUSJ.js";import"./CartesianAxis-BXFWNciL.js";import"./tags-1ets24TJ.js";import"./Layer-te4AewE4.js";import"./Text-DbbZHWIu.js";import"./ZIndexLayer-BDJe76H1.js";import"./Label-xwopqwyP.js";import"./types-BWok7-0S.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BzsZCxqZ.js";import"./symbol-CjbwcTmU.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useAnimationId-658BqWD4.js";import"./Cross-Cwb8dN7y.js";import"./Rectangle-9e86epNn.js";import"./util-Dxo8gN5i.js";import"./Sector-CNUdWKzD.js";import"./useIsDotOffScreen-D4A4-OZB.js";import"./dataEntryStyles-CgxNznDO.js";import"./ActivePoints-SkALt7co.js";import"./Dot--1qR0idA.js";import"./activeStyles-CD0Y8TQR.js";import"./ErrorBarContext-mzc6OFv0.js";import"./SetGraphicalItem-B8sTIKyx.js";import"./ActiveShapeUtils-fYwl1kR1.js";import"./useEffectiveDataKey-C6dijrMU.js";import"./step-CA1C_AjY.js";const Nt={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let a=1,S=m.length;a<S;++a){let b=0;const r=m[a-1],i=m[a];if(s(r.x)&&s(r.y)&&s(i.x)&&s(i.y)){let e=Math.abs(r.x-i.x);const g=(i.x-r.x)/e,u=(i.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${a}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},p={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},qt=["CustomLineShapeChart"];var L,x,E;p.parameters={...p.parameters,docs:{...(L=p.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
