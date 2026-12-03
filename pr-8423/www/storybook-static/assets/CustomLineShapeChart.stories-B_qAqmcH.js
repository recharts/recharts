import{R as t}from"./iframe-DOiK2aPI.js";import{R as D,l as p}from"./zIndexSlice-By14QTQN.js";import{L as v}from"./LineChartArgs-B5EKjR8R.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-B9xqavE7.js";import{C as M}from"./CartesianGrid-SKGTVnNM.js";import{X as $}from"./XAxis-__zCfcwC.js";import{Y as I}from"./YAxis-BWHAxRmf.js";import{L as O}from"./Legend-BgMRC5F0.js";import{T as W}from"./Tooltip-B7hi6zgm.js";import{L as f}from"./Line-CHk_D8F1.js";import{C as X}from"./Curve-DE7tAGs_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-puZZcn8z.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BkNLaEqt.js";import"./index-a6zC5OwM.js";import"./index-VwKEcnBk.js";import"./RechartsWrapper-CXmxJ01Y.js";import"./axisSelectors-VDqjMCQk.js";import"./polarAxisSelectors-BWCQx1Pb.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-NPX7j2Zh.js";import"./index-qnKRFQGB.js";import"./index-CDBP0q5u.js";import"./renderedTicksSlice-Cy7BrhpN.js";import"./index-BkEDgzZL.js";import"./fillDefinitions-NOYTCYdM.js";import"./CartesianChart-CDA2w9kd.js";import"./chartDataContext-PiLdeGcB.js";import"./CategoricalChart-DV2liegb.js";import"./CartesianAxis-CPqN59iq.js";import"./Layer-D3q8lgri.js";import"./Text-DHER5hyi.js";import"./ZIndexLayer-DGfPxYSf.js";import"./Label-BkSLrTd_.js";import"./types-DOOZrly5.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-B4W48Arf.js";import"./symbol-CWfKnGqX.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BCX9Id8X.js";import"./uniqBy-BPTspjdx.js";import"./iteratee-BH4SDbTT.js";import"./isArguments-D_mRQkS-.js";import"./useAnimationId-CIshetnU.js";import"./Cross-BvRI1Zzo.js";import"./Rectangle-BAOgLDK1.js";import"./util-Dxo8gN5i.js";import"./Sector-CrCeZT60.js";import"./getRadiusAndStrokeWidthFromDot-BwaRAqvL.js";import"./useZoomAwareAnimation-D6Z0PDVN.js";import"./dataEntryStyles-VMmwkDtE.js";import"./ActivePoints-CnTxrG9E.js";import"./Dot-DBpwOLYv.js";import"./activeStyles-DC46qW-Y.js";import"./ErrorBarContext-C4KTs_yR.js";import"./SetGraphicalItem-CCm3jmNd.js";import"./ActiveShapeUtils-DXoSsRld.js";import"./useEffectiveDataKey-CTi6BF4v.js";import"./step-pgFilF3a.js";const Ht={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let i=1,S=m.length;i<S;++i){let b=0;const r=m[i-1],a=m[i];if(p(r.x)&&p(r.y)&&p(a.x)&&p(a.y)){let e=Math.abs(r.x-a.x);const g=(a.x-r.x)/e,u=(a.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${i}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},s={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Jt=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
