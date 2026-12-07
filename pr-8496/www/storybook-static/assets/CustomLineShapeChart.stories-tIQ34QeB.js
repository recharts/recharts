import{R as t}from"./iframe-CNrhsO2T.js";import{R as D,l as p}from"./zIndexSlice-D9alHz-i.js";import{L as v}from"./LineChartArgs-RxgmzGgS.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-BGIdfhsI.js";import{C as M}from"./CartesianGrid-CCvActvh.js";import{X as $}from"./XAxis-C7_mXuC0.js";import{Y as I}from"./YAxis-DP4ta60F.js";import{L as O}from"./Legend-D7MFEBm2.js";import{T as W}from"./Tooltip-5CK8s1Of.js";import{L as f}from"./Line-TJQXhzst.js";import{C as X}from"./Curve-BPzHhOMf.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DkRACRiV.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-jqwNFPNw.js";import"./index-Sp6KAnsm.js";import"./index-EG9LbxHx.js";import"./RechartsWrapper-ClkWiEmB.js";import"./axisSelectors-DI4eA2Ot.js";import"./polarAxisSelectors-B12R_Uc-.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CntMDjt9.js";import"./index-D0rytVzf.js";import"./index-CNzijC94.js";import"./renderedTicksSlice-DvRmAOkW.js";import"./index-Dbp3ZrDh.js";import"./fillDefinitions-_XIEt2CN.js";import"./CartesianChart-itH3bahS.js";import"./chartDataContext-C41Uu4Kb.js";import"./CategoricalChart-DdKjBIHk.js";import"./CartesianAxis-BvOVUgw2.js";import"./Layer-CsoxoaJs.js";import"./Text-DlGwU-br.js";import"./ZIndexLayer-BFXI4C0l.js";import"./Label-BSEreKQU.js";import"./types-DMhm0X2H.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-CohMCYZS.js";import"./symbol-Cd9_TCBB.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BcUIpd47.js";import"./uniqBy-BLjtB2Mp.js";import"./iteratee-DTYttQM2.js";import"./isArguments-D_mRQkS-.js";import"./useAnimationId-CcY7vPNp.js";import"./Cross-anKN4IMK.js";import"./Rectangle-DVv2kRDe.js";import"./util-Dxo8gN5i.js";import"./Sector-BB0BE-4s.js";import"./getRadiusAndStrokeWidthFromDot-2RPsx84-.js";import"./useZoomAwareAnimation-DE6jPKHF.js";import"./dataEntryStyles-jm3RV3pE.js";import"./ActivePoints-BzcTa25D.js";import"./Dot-CSCMSd6s.js";import"./activeStyles-Bp-h9qPG.js";import"./ErrorBarContext-D-dxmawj.js";import"./SetGraphicalItem-BFHC0F5T.js";import"./ActiveShapeUtils-CThu-h82.js";import"./useEffectiveDataKey-9xHBCpMc.js";import"./step-COyYUWLk.js";const Ht={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let i=1,S=m.length;i<S;++i){let b=0;const r=m[i-1],a=m[i];if(p(r.x)&&p(r.y)&&p(a.x)&&p(a.y)){let e=Math.abs(r.x-a.x);const g=(a.x-r.x)/e,u=(a.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${i}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},s={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Jt=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
