import{R as t}from"./iframe-BVZQhDQb.js";import{R as D,l as p}from"./zIndexSlice-CvPFV0rE.js";import{L as v}from"./LineChartArgs-C6kzjQAk.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-Df_s7sR9.js";import{C as M}from"./CartesianGrid-Cz0l7Ciw.js";import{X as $}from"./XAxis-CxqEoUs4.js";import{Y as I}from"./YAxis-ChnKI8H8.js";import{L as O}from"./Legend-CGu4iy2N.js";import{T as W}from"./Tooltip-C0TotN4r.js";import{L as f}from"./Line-BiCU8sJ9.js";import{C as X}from"./Curve-D2zvLt-9.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BIMNI2eS.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-G7AA5-HZ.js";import"./index-Z6N3ZeQa.js";import"./index-fpB_VrVG.js";import"./RechartsWrapper-ChWnDyRW.js";import"./axisSelectors-C4CRZ3K2.js";import"./polarAxisSelectors-CFBvK-jd.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DoHiRESg.js";import"./index-D3f-t57o.js";import"./index-CQCfwvvM.js";import"./renderedTicksSlice-CiDT9x5W.js";import"./index-Dzg4iVTy.js";import"./fillDefinitions-BqkedMrU.js";import"./CartesianChart-Cn2kve4d.js";import"./chartDataContext-Cb6rHOKi.js";import"./CategoricalChart-BvORztFy.js";import"./CartesianAxis-D40kW6wB.js";import"./Layer-BGZuzTlK.js";import"./Text-us7rHdD6.js";import"./ZIndexLayer-Cuw0A80Z.js";import"./Label-DGHJNstg.js";import"./types-BvnuYHtS.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-DLHLz281.js";import"./symbol-CnPuIh6W.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Dby5CKyW.js";import"./uniqBy-Lcb6kwOB.js";import"./iteratee-Bwhr6qmM.js";import"./isArguments-D_mRQkS-.js";import"./useAnimationId-BDIrplxq.js";import"./Cross-C4bHxJaB.js";import"./Rectangle-DYvew1M6.js";import"./util-Dxo8gN5i.js";import"./Sector-BJWEaKcz.js";import"./getRadiusAndStrokeWidthFromDot-CfgS4t_-.js";import"./useZoomAwareAnimation-1kPjf9aD.js";import"./dataEntryStyles-DR0xnuIu.js";import"./ActivePoints-DKniYuU2.js";import"./Dot-sgUC6VHk.js";import"./activeStyles-1Veyb6Gh.js";import"./ErrorBarContext-bBn0NzwS.js";import"./SetGraphicalItem-D9-QUsd-.js";import"./ActiveShapeUtils-U11X9-O8.js";import"./useEffectiveDataKey-CSWAQicP.js";import"./step-B09WOZ3Q.js";const Ht={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let i=1,S=m.length;i<S;++i){let b=0;const r=m[i-1],a=m[i];if(p(r.x)&&p(r.y)&&p(a.x)&&p(a.y)){let e=Math.abs(r.x-a.x);const g=(a.x-r.x)/e,u=(a.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${i}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},s={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Jt=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
