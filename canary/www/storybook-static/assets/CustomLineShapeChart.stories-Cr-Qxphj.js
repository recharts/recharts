import{R as t}from"./iframe-cfXf34DH.js";import{R as D,l as p}from"./zIndexSlice-B2K6Az4H.js";import{L as v}from"./LineChartArgs-_4Tl32i6.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-DSCYGFfN.js";import{C as M}from"./CartesianGrid-BHKSJMqK.js";import{X as $}from"./XAxis-yQNuzLC_.js";import{Y as I}from"./YAxis-CTLk6JV3.js";import{L as O}from"./Legend-B3AKkWcv.js";import{T as W}from"./Tooltip-BYiCTjoa.js";import{L as f}from"./Line-z_ioQVXr.js";import{C as X}from"./Curve-DsVP91V9.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CmNN-JDB.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-B5MMgn46.js";import"./index-Cet5XJi0.js";import"./index-DJWpyWfD.js";import"./RechartsWrapper-CgsKdOqN.js";import"./axisSelectors-DwTGNerh.js";import"./polarAxisSelectors-Ij2nHsLp.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-4eRiPiZm.js";import"./index-CnUGVncs.js";import"./index-BtdtwX8E.js";import"./renderedTicksSlice-xLWAMBBT.js";import"./index-cHOTRa71.js";import"./fillDefinitions-CzSjeYJU.js";import"./CartesianChart-CoPowIr0.js";import"./chartDataContext-CRhsaI1Q.js";import"./CategoricalChart-B7JtOdWb.js";import"./CartesianAxis-BPjNG-PL.js";import"./Layer-W8iqyjF8.js";import"./Text-C-r00mcG.js";import"./ZIndexLayer-D6DtRyp7.js";import"./Label-D3XCo9Qu.js";import"./types-BevJxTxm.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-89AZcgqL.js";import"./symbol-BhTYskvZ.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-jlB6OyfI.js";import"./uniqBy-DDcNupk3.js";import"./iteratee-Bk8kqBBy.js";import"./isArguments-D_mRQkS-.js";import"./useAnimationId-CX5rWjHS.js";import"./Cross-CBZIPI-A.js";import"./Rectangle-PqjcKZxR.js";import"./util-Dxo8gN5i.js";import"./Sector-CdjTvvDn.js";import"./getRadiusAndStrokeWidthFromDot-n_Vd0pWb.js";import"./useZoomAwareAnimation-c4lzS-p7.js";import"./dataEntryStyles-B0XxBCef.js";import"./ActivePoints-BoeZlKYu.js";import"./Dot-By_heylg.js";import"./activeStyles-79tXKRH6.js";import"./ErrorBarContext-C7Fny18E.js";import"./SetGraphicalItem-Dv8AzFS7.js";import"./ActiveShapeUtils-xzQkNYpt.js";import"./useEffectiveDataKey-BOH1ZbzN.js";import"./step-DR8npLlW.js";const Ht={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let i=1,S=m.length;i<S;++i){let b=0;const r=m[i-1],a=m[i];if(p(r.x)&&p(r.y)&&p(a.x)&&p(a.y)){let e=Math.abs(r.x-a.x);const g=(a.x-r.x)/e,u=(a.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${i}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},s={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Jt=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
