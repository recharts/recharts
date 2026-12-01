import{R as t}from"./iframe-u1xCTAW2.js";import{R as D,l as p}from"./zIndexSlice-BuBApvkl.js";import{L as v}from"./LineChartArgs-C6kzjQAk.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-CY-dHq__.js";import{C as M}from"./CartesianGrid-CIVhWZM1.js";import{X as $}from"./XAxis-DtuVrTc_.js";import{Y as I}from"./YAxis-DONpnTyB.js";import{L as O}from"./Legend-DdVHOK-k.js";import{T as W}from"./Tooltip-BEgY-Ukp.js";import{L as f}from"./Line-DSPBC2pl.js";import{C as X}from"./Curve-B8qUWD5P.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cw7JMETi.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BgVjGbC9.js";import"./index-Cg0cU_uw.js";import"./index-C6DwbUyl.js";import"./RechartsWrapper-DwrQi-1d.js";import"./axisSelectors-Bp7MKrku.js";import"./polarAxisSelectors-DPnnWi84.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BOsEBQmo.js";import"./index-RzvIT3DF.js";import"./index-92KwmuRc.js";import"./renderedTicksSlice-CsT9hj6E.js";import"./index-BGvo_Mkz.js";import"./fillDefinitions-qbJJd4kg.js";import"./CartesianChart-B-KwrFm1.js";import"./chartDataContext-ClF65Mmp.js";import"./CategoricalChart-y76Q3jeo.js";import"./CartesianAxis-Mj97baEt.js";import"./Layer-CaQKJFkG.js";import"./Text-CWLns9Dt.js";import"./ZIndexLayer-Do12BoKr.js";import"./Label-CxV6AjGt.js";import"./types-CUKKA6L7.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-sMIlV0cB.js";import"./symbol-Bk6FPoQI.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DwxYRAl6.js";import"./uniqBy-C7tCd9PP.js";import"./iteratee-QhEAgeIw.js";import"./isArguments-D_mRQkS-.js";import"./useAnimationId-BTQzrLH6.js";import"./Cross-SHrk9NEn.js";import"./Rectangle-B00gqT_C.js";import"./util-Dxo8gN5i.js";import"./Sector-DPliRjoe.js";import"./getRadiusAndStrokeWidthFromDot-Do0we-vZ.js";import"./useZoomAwareAnimation-BKu6fE8y.js";import"./dataEntryStyles-WstE-dSO.js";import"./ActivePoints-DIy9IpG7.js";import"./Dot-0eUAQZVH.js";import"./activeStyles-in0opgbm.js";import"./ErrorBarContext-Cy665MFW.js";import"./SetGraphicalItem-BbxXO6a3.js";import"./ActiveShapeUtils-R88qMPyv.js";import"./useEffectiveDataKey-DL1rIyOy.js";import"./step-DWKfUSYT.js";const Ht={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let i=1,S=m.length;i<S;++i){let b=0;const r=m[i-1],a=m[i];if(p(r.x)&&p(r.y)&&p(a.x)&&p(a.y)){let e=Math.abs(r.x-a.x);const g=(a.x-r.x)/e,u=(a.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${i}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},s={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Jt=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
