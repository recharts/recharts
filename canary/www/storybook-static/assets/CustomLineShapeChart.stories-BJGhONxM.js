import{R as t}from"./iframe-CzBEbYhj.js";import{R as D,l as p}from"./zIndexSlice-Bf3bXajj.js";import{L as v}from"./LineChartArgs-RxgmzGgS.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-HsRPonXM.js";import{C as M}from"./CartesianGrid-CE-JnJgE.js";import{X as $}from"./XAxis-BqnOV5Rw.js";import{Y as I}from"./YAxis-eJmbrg06.js";import{L as O}from"./Legend-CGW8y7TV.js";import{T as W}from"./Tooltip-D0nTLZP7.js";import{L as f}from"./Line-BlzgJKhL.js";import{C as X}from"./Curve-CCN6jEkF.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bo0t7wWm.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-PZpQY1KK.js";import"./index-D4Tw54oW.js";import"./index-TuTZFmRt.js";import"./RechartsWrapper-DBbqsWe5.js";import"./axisSelectors-CdiUpbI0.js";import"./polarAxisSelectors-CB_oOTX-.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DakjNN4B.js";import"./index-By-L_dUL.js";import"./index-0IIa88Vj.js";import"./renderedTicksSlice-BDGSNRca.js";import"./index-BMa8RP32.js";import"./fillDefinitions-Bz05taga.js";import"./CartesianChart-fNBdGPzw.js";import"./chartDataContext-DH-BeFvI.js";import"./CategoricalChart-DL195hTi.js";import"./CartesianAxis-CQuPKPO-.js";import"./Layer-bIqPQFBm.js";import"./Text-D-4YgFhn.js";import"./ZIndexLayer-yvl452b0.js";import"./Label-Be2vFfQW.js";import"./types-Bs3UE4sH.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-dof-vXoy.js";import"./symbol-Dr9m12Jp.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Ba3y0BIV.js";import"./uniqBy-D3c0qU_E.js";import"./iteratee-9wGqPuo8.js";import"./isArguments-B4od1vDN.js";import"./useAnimationId-BoCQ-5uY.js";import"./Cross-L4wOt-NW.js";import"./Rectangle-B-NXUltK.js";import"./util-Dxo8gN5i.js";import"./Sector-B4NhtB06.js";import"./getRadiusAndStrokeWidthFromDot-DbSByd9n.js";import"./useZoomAwareAnimation-DMEsvxre.js";import"./dataEntryStyles-BP3G2PHI.js";import"./ActivePoints-D0vc4miW.js";import"./Dot-6xhl20bg.js";import"./activeStyles-BzjAMXix.js";import"./ErrorBarContext-CiD5pDFZ.js";import"./SetGraphicalItem-CSEy3c6g.js";import"./ActiveShapeUtils-BweuAsCT.js";import"./useEffectiveDataKey-C0ddQlJl.js";import"./step-CoWKRSyU.js";const zt={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let i=1,S=m.length;i<S;++i){let b=0;const r=m[i-1],a=m[i];if(p(r.x)&&p(r.y)&&p(a.x)&&p(a.y)){let e=Math.abs(r.x-a.x);const g=(a.x-r.x)/e,u=(a.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${i}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},s={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Ht=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
