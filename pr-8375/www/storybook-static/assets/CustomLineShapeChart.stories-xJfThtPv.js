import{R as t}from"./iframe-CQuaaQSv.js";import{R as D,l as p}from"./zIndexSlice-C5I-uEoH.js";import{L as v}from"./LineChartArgs-C6kzjQAk.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-DreIyCOP.js";import{C as M}from"./CartesianGrid-_5Dm3xch.js";import{X as $}from"./XAxis-BuuOQkq9.js";import{Y as I}from"./YAxis-wxb4Z8tl.js";import{L as O}from"./Legend-01saG-X7.js";import{T as W}from"./Tooltip-Cv1tn1r6.js";import{L as f}from"./Line-B5IsELgn.js";import{C as X}from"./Curve-DfIS4ImX.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dprj5PkH.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-pvC8BMuV.js";import"./index-Bem2MteB.js";import"./index-Cwr4otIo.js";import"./RechartsWrapper-Dwz3ECS1.js";import"./axisSelectors-BJIIFl54.js";import"./polarAxisSelectors-CGtyaYM2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BbHLbzU6.js";import"./index-CzxOIivO.js";import"./index-DUk2H0h2.js";import"./renderedTicksSlice-wbpwCAkG.js";import"./index-ShFesvcg.js";import"./fillDefinitions-DBX3Yw5f.js";import"./CartesianChart-DjBIsyA2.js";import"./chartDataContext-jpYIoNkJ.js";import"./CategoricalChart-DhRBBf0O.js";import"./CartesianAxis-D9yAbVjh.js";import"./Layer-GLRo6Owp.js";import"./Text-C8B-NUiD.js";import"./ZIndexLayer-eVgYGXZX.js";import"./Label-C3fvmerU.js";import"./types-owfhHpOI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-CIeAZCS1.js";import"./symbol-ML8ApK38.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-6tx0w3D1.js";import"./uniqBy-eCW0OH5U.js";import"./iteratee-D0wbOwht.js";import"./isArguments-D_mRQkS-.js";import"./useAnimationId-CVfQoKGE.js";import"./Cross-CBSqdUah.js";import"./Rectangle-Bfk_E7kq.js";import"./util-Dxo8gN5i.js";import"./Sector-EJBKs7-e.js";import"./getRadiusAndStrokeWidthFromDot-CO3CkPcv.js";import"./useZoomAwareAnimation-7qGZkiyF.js";import"./dataEntryStyles-CCzpohsb.js";import"./ActivePoints-Buh4mopN.js";import"./Dot-DXg1Zydw.js";import"./activeStyles-Bu2Fpkow.js";import"./ErrorBarContext-CfiGMsix.js";import"./SetGraphicalItem-C7m07YTX.js";import"./ActiveShapeUtils-Cy83hYLz.js";import"./useEffectiveDataKey-D3qaHpoL.js";import"./step-FQ1TZDPI.js";const Ht={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let i=1,S=m.length;i<S;++i){let b=0;const r=m[i-1],a=m[i];if(p(r.x)&&p(r.y)&&p(a.x)&&p(a.y)){let e=Math.abs(r.x-a.x);const g=(a.x-r.x)/e,u=(a.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${i}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},s={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Jt=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
