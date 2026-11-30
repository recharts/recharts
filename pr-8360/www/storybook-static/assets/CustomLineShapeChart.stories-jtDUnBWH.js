import{R as t}from"./iframe-C2-Lx8ko.js";import{R as D,l as p}from"./zIndexSlice-Cs56HYfn.js";import{L as v}from"./LineChartArgs-C6kzjQAk.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-D41yWhvt.js";import{C as M}from"./CartesianGrid-DItE60Fe.js";import{X as $}from"./XAxis-BqSaoAtW.js";import{Y as I}from"./YAxis-c2CieNiq.js";import{L as O}from"./Legend-DTy4SbFQ.js";import{T as W}from"./Tooltip-DaVhDTlS.js";import{L as f}from"./Line-CKCcUV1V.js";import{C as X}from"./Curve-CyFGaLv3.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-sQieaX07.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-Bc5MAE-2.js";import"./index-BipzMehX.js";import"./index-ulsjqbtY.js";import"./RechartsWrapper-CoMA8JzY.js";import"./axisSelectors-CfPNsV3J.js";import"./polarAxisSelectors-WBuKtnbw.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Civ1jxDW.js";import"./index-BVQxqir8.js";import"./index-CNYKzeuz.js";import"./renderedTicksSlice-BgvKdJoL.js";import"./index-4S5krY8b.js";import"./fillDefinitions-ZrLaWAi1.js";import"./CartesianChart-CtiFKSR2.js";import"./chartDataContext-DOIsUDkG.js";import"./CategoricalChart-C07jsRvD.js";import"./CartesianAxis-DiGqGuC3.js";import"./Layer-DP-Bkfcq.js";import"./Text-G3lievnl.js";import"./ZIndexLayer-2QxLUTcE.js";import"./Label-BTc3_6lN.js";import"./types-CH6u5SkL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-y-zi6y42.js";import"./symbol-CR2JSFRK.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BPNo0_GM.js";import"./uniqBy-BRlqfEFd.js";import"./iteratee-Ddqt4E5D.js";import"./isArguments-yB-y1yaH.js";import"./useAnimationId-DO1JSI5-.js";import"./Cross-B89dP5WL.js";import"./Rectangle-BTRIShx9.js";import"./util-Dxo8gN5i.js";import"./Sector-DlDBRYQR.js";import"./getRadiusAndStrokeWidthFromDot-BEfRskC4.js";import"./dataEntryStyles-CLYvOTtX.js";import"./ActivePoints-DKJpcjUa.js";import"./Dot-BIYi_Ftr.js";import"./activeStyles-BS5qbdQg.js";import"./ErrorBarContext-lxrtVPCL.js";import"./SetGraphicalItem-3rULPV0F.js";import"./ActiveShapeUtils-D2yr2MmE.js";import"./useEffectiveDataKey-5plEEUpQ.js";import"./step-CSEV5oPD.js";const zt={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let i=1,S=m.length;i<S;++i){let b=0;const r=m[i-1],a=m[i];if(p(r.x)&&p(r.y)&&p(a.x)&&p(a.y)){let e=Math.abs(r.x-a.x);const g=(a.x-r.x)/e,u=(a.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${i}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},s={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Ht=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
