import{R as t}from"./iframe-0HjqKS0h.js";import{R as D,l as p}from"./zIndexSlice-BQ_O_RFp.js";import{L as v}from"./LineChartArgs-B5EKjR8R.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-BWY8CG5t.js";import{C as M}from"./CartesianGrid-OvQDR39b.js";import{X as $}from"./XAxis-BQ7FkAZq.js";import{Y as I}from"./YAxis-DtBtO1iP.js";import{L as O}from"./Legend-BtGPITLn.js";import{T as W}from"./Tooltip-BQKgqN7E.js";import{L as f}from"./Line-EaYx4ZIY.js";import{C as X}from"./Curve-Bkh1c3J3.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-JXHKzV3B.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-VxZ48yk8.js";import"./index-DzF81kah.js";import"./index-4sGUrK4U.js";import"./RechartsWrapper-CzPgv8Af.js";import"./axisSelectors-BQDi_nlt.js";import"./polarAxisSelectors-BJakT1U2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BxfhH3Mf.js";import"./index--l-DTrnD.js";import"./index-BOTxGnpf.js";import"./renderedTicksSlice-CuiZab8b.js";import"./index-CPKGKlXX.js";import"./fillDefinitions-CNopHVpq.js";import"./CartesianChart-BCdBlz16.js";import"./chartDataContext-BdttoquR.js";import"./CategoricalChart-D-pVtzT6.js";import"./CartesianAxis-DiOXKMNG.js";import"./Layer-DlCWLBL8.js";import"./Text-ZGCOILcP.js";import"./ZIndexLayer-zhe-uwUK.js";import"./Label-DJa2TODg.js";import"./types-BrIIi7bn.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-BLnjTlNm.js";import"./symbol-K5Zdsukl.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CeqoaP8o.js";import"./uniqBy-BUOzp5Tf.js";import"./iteratee-gT87PB07.js";import"./isArguments-D_mRQkS-.js";import"./useAnimationId-CF__9mLW.js";import"./Cross-C6rQ5Sk7.js";import"./Rectangle-14cTNLgv.js";import"./util-Dxo8gN5i.js";import"./Sector-BX-ogDjI.js";import"./getRadiusAndStrokeWidthFromDot-iQ7ohJrC.js";import"./useZoomAwareAnimation-RqSGrh4F.js";import"./dataEntryStyles-B-GBRQrf.js";import"./ActivePoints-QJcoyZwE.js";import"./Dot-FRNkTLJ_.js";import"./activeStyles-Cwl1MzXv.js";import"./ErrorBarContext-Chwmbz4I.js";import"./SetGraphicalItem-BpSORNfa.js";import"./ActiveShapeUtils-DNOOZcRR.js";import"./useEffectiveDataKey-Ctim1ENV.js";import"./step-Bxn-Y1yq.js";const Ht={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let i=1,S=m.length;i<S;++i){let b=0;const r=m[i-1],a=m[i];if(p(r.x)&&p(r.y)&&p(a.x)&&p(a.y)){let e=Math.abs(r.x-a.x);const g=(a.x-r.x)/e,u=(a.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${i}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},s={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Jt=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
