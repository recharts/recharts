import{R as t}from"./iframe-f0HxxrqW.js";import{R as D,l as p}from"./zIndexSlice-BTVUmKeU.js";import{L as v}from"./LineChartArgs-B5EKjR8R.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-DWNfvm_3.js";import{C as M}from"./CartesianGrid-DSikvjle.js";import{X as $}from"./XAxis-Dq8TLvDM.js";import{Y as I}from"./YAxis-Ce5ytj1W.js";import{L as O}from"./Legend-Z0g3YjGS.js";import{T as W}from"./Tooltip-3TZ3PCWy.js";import{L as f}from"./Line-BkTx3cFN.js";import{C as X}from"./Curve-C6xhgOnw.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BRr6-teP.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-D2Xbvp-V.js";import"./index-DrNcpe6Q.js";import"./index-B8Lg6NNm.js";import"./RechartsWrapper-5XSQkfl4.js";import"./axisSelectors-BUtUTV9K.js";import"./polarAxisSelectors-BKJl6NwQ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BNyhd-wt.js";import"./index-CWyAWiiY.js";import"./index-BP74Nn7S.js";import"./renderedTicksSlice-CEljSRD4.js";import"./index-BwChqF0G.js";import"./fillDefinitions-BAy4h8v8.js";import"./CartesianChart-DxWP8pZj.js";import"./chartDataContext-DRjEOACc.js";import"./CategoricalChart-6BHWZPJt.js";import"./CartesianAxis-Dkr9O1Oy.js";import"./Layer-CwPlipjg.js";import"./Text-xeMH39xZ.js";import"./ZIndexLayer-BXLg0_J2.js";import"./Label-pbaHi5f-.js";import"./types-BKUbPqL9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-DzPG1Cv4.js";import"./symbol-DXkpMofQ.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BMDLj-mk.js";import"./uniqBy-gVHuo93y.js";import"./iteratee-BDNX3sSD.js";import"./isArguments-D_mRQkS-.js";import"./useAnimationId-DQWnEbjO.js";import"./Cross-VGk4jdGW.js";import"./Rectangle-CIopvz9H.js";import"./util-Dxo8gN5i.js";import"./Sector-CfvYXxXs.js";import"./getRadiusAndStrokeWidthFromDot-BkF81YqF.js";import"./useZoomAwareAnimation-Bu6H6zhx.js";import"./dataEntryStyles-CoU7Z17r.js";import"./ActivePoints-BjMhQTvQ.js";import"./Dot-DagspBBc.js";import"./activeStyles-grvlLVUo.js";import"./ErrorBarContext-ZdEeHHEf.js";import"./SetGraphicalItem-DYYQKq1K.js";import"./ActiveShapeUtils-DXrAzLGt.js";import"./useEffectiveDataKey-BfQ57glJ.js";import"./step-DdbdCXaG.js";const Ht={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let i=1,S=m.length;i<S;++i){let b=0;const r=m[i-1],a=m[i];if(p(r.x)&&p(r.y)&&p(a.x)&&p(a.y)){let e=Math.abs(r.x-a.x);const g=(a.x-r.x)/e,u=(a.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${i}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},s={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Jt=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
