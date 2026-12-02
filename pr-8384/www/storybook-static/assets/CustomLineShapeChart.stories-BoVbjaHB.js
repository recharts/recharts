import{R as t}from"./iframe-CaRL06_q.js";import{R as D,l as p}from"./zIndexSlice-B3-EXDSn.js";import{L as v}from"./LineChartArgs-C6kzjQAk.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-D01B6OKn.js";import{C as M}from"./CartesianGrid-785WRVIk.js";import{X as $}from"./XAxis-BZYW8fNw.js";import{Y as I}from"./YAxis-B1YRibEO.js";import{L as O}from"./Legend-DSWjdAMA.js";import{T as W}from"./Tooltip-C-VI8kb8.js";import{L as f}from"./Line-CitrF506.js";import{C as X}from"./Curve-CWaMq-Km.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BUuP1dQg.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CZtCFflw.js";import"./index-CUFtJBvv.js";import"./index-Cc-J8AIn.js";import"./RechartsWrapper-B5H8LQiG.js";import"./axisSelectors-DupxNv6A.js";import"./polarAxisSelectors-Dd4CfOxC.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bab0EpP9.js";import"./index-BKhD2lkw.js";import"./index-C1vFXapm.js";import"./renderedTicksSlice-s_xYCdAI.js";import"./index-D7zmHCNL.js";import"./fillDefinitions-Dxrl2rgS.js";import"./CartesianChart-BikTPWpC.js";import"./chartDataContext-C4XNpRE_.js";import"./CategoricalChart-BimSVwvC.js";import"./CartesianAxis-XEI1dtIp.js";import"./Layer-Da0BtykQ.js";import"./Text-nLI6TPLL.js";import"./ZIndexLayer-Bytx5pPT.js";import"./Label-Duy8SWvw.js";import"./types-Bla6_F2g.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-6yz78P14.js";import"./symbol-D_xubDJC.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DnkjHmrk.js";import"./uniqBy-Dg59ZrgO.js";import"./iteratee-Ddrxc8hJ.js";import"./isArguments-D_mRQkS-.js";import"./useAnimationId-vGkXRffO.js";import"./Cross-YOA0aTYZ.js";import"./Rectangle-CT1slM5q.js";import"./util-Dxo8gN5i.js";import"./Sector-BfA_-PEX.js";import"./getRadiusAndStrokeWidthFromDot-C9XRDHaU.js";import"./useZoomAwareAnimation-CzCBLYqu.js";import"./dataEntryStyles-BgKJkCCn.js";import"./ActivePoints-DyMAtBIb.js";import"./Dot-JRRSf6r7.js";import"./activeStyles-DPgNHHFj.js";import"./ErrorBarContext-DNh9P5yT.js";import"./SetGraphicalItem-C1Nsg2Ts.js";import"./ActiveShapeUtils-CComG5R9.js";import"./useEffectiveDataKey-Bzczi6sA.js";import"./step-BmFHMx3z.js";const Ht={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let i=1,S=m.length;i<S;++i){let b=0;const r=m[i-1],a=m[i];if(p(r.x)&&p(r.y)&&p(a.x)&&p(a.y)){let e=Math.abs(r.x-a.x);const g=(a.x-r.x)/e,u=(a.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${i}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},s={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Jt=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
