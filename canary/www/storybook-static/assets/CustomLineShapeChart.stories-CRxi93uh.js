import{R as t}from"./iframe-B4e8_k8Z.js";import{R as D,l as p}from"./zIndexSlice-CdlBxSeW.js";import{L as v}from"./LineChartArgs-_4Tl32i6.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-CWT0oi_H.js";import{C as M}from"./CartesianGrid-BncJVt5C.js";import{X as $}from"./XAxis-BYsLajHC.js";import{Y as I}from"./YAxis-Dm54rH_o.js";import{L as O}from"./Legend-BylZXJfD.js";import{T as W}from"./Tooltip-D_f-lpUa.js";import{L as f}from"./Line-97PvnYVA.js";import{C as X}from"./Curve-BpAXyjK6.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BgemFMKB.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Dhm7iTLn.js";import"./index-iIR_zHwd.js";import"./index-DpFMyQ87.js";import"./RechartsWrapper-CKHh1376.js";import"./axisSelectors-Br9S66F8.js";import"./polarAxisSelectors-6whLT6Mp.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-C5NX7GHh.js";import"./index-CcYi9a6Y.js";import"./index-D96XhJbk.js";import"./renderedTicksSlice-BCxo11J8.js";import"./index-D2WG-wpD.js";import"./fillDefinitions-D5qW5ZdU.js";import"./CartesianChart-HAClk8o5.js";import"./chartDataContext-CxatgtEH.js";import"./CategoricalChart-BE7flgFR.js";import"./CartesianAxis-CqyG1uVc.js";import"./Layer-Ba4bblTP.js";import"./Text-0crEHsOY.js";import"./ZIndexLayer-CBibagxX.js";import"./Label-DK8EA1j0.js";import"./types-efI9PxDn.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-DQ_wxBQu.js";import"./symbol-Bkvv5tWw.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-C_16YJ9-.js";import"./uniqBy-CLE_7zQF.js";import"./iteratee-BEJbGocR.js";import"./isArguments-D_mRQkS-.js";import"./useAnimationId-Dm8jPfkV.js";import"./Cross-DNe7fAo9.js";import"./Rectangle-DdgYYmhH.js";import"./util-Dxo8gN5i.js";import"./Sector-VO2GY_Lv.js";import"./getRadiusAndStrokeWidthFromDot-WPPXHgvB.js";import"./useZoomAwareAnimation-B2_tsgt1.js";import"./dataEntryStyles-DYAHFhb6.js";import"./ActivePoints-Be-g7KLI.js";import"./Dot-AIh2C5oJ.js";import"./activeStyles-BzeVopT9.js";import"./ErrorBarContext-CmEF10v0.js";import"./SetGraphicalItem-CE_nEu8n.js";import"./ActiveShapeUtils-D-JFQi7z.js";import"./useEffectiveDataKey-txqzgvTQ.js";import"./step-BNvFNA-I.js";const Ht={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let i=1,S=m.length;i<S;++i){let b=0;const r=m[i-1],a=m[i];if(p(r.x)&&p(r.y)&&p(a.x)&&p(a.y)){let e=Math.abs(r.x-a.x);const g=(a.x-r.x)/e,u=(a.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${i}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},s={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Jt=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
