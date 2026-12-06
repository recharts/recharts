import{R as t}from"./iframe-BAFUS_wY.js";import{R as D,l as p}from"./zIndexSlice-QND-G94E.js";import{L as v}from"./LineChartArgs-D7-u0z9r.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-CIzaX9tb.js";import{C as M}from"./CartesianGrid-BflxohVH.js";import{X as $}from"./XAxis-DjSAi5Zm.js";import{Y as I}from"./YAxis-VsVHOzgl.js";import{L as O}from"./Legend-D5vmJo_r.js";import{T as W}from"./Tooltip-CN81aDx-.js";import{L as f}from"./Line-uyE1klTw.js";import{C as X}from"./Curve-D3izBD0v.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C2-8ZxPn.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DLOG9G-B.js";import"./index-BkgM7F0J.js";import"./index-BeynaIMj.js";import"./RechartsWrapper-BndIalUN.js";import"./axisSelectors-C4qKTFyt.js";import"./polarAxisSelectors-DBD__i7_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B0xn4Vh7.js";import"./index-B0p6ovJJ.js";import"./index-DrpEaFPc.js";import"./renderedTicksSlice-Cf_ikFDr.js";import"./index-BPLyBFsH.js";import"./fillDefinitions-D_g28KAH.js";import"./CartesianChart-BnIlSx62.js";import"./chartDataContext-rPbmsiMB.js";import"./CategoricalChart-BJZzE8UQ.js";import"./CartesianAxis-DZItNzMD.js";import"./Layer-B7K3XGPN.js";import"./Text-CGQ7RtGW.js";import"./ZIndexLayer-DL8i5Z4S.js";import"./Label-mgzxH2ee.js";import"./types-CjnTzCkV.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-CNhBdW7-.js";import"./symbol-DJWyrykc.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DbJOODdT.js";import"./uniqBy-sLM6ejkz.js";import"./iteratee-D_UhJ8ST.js";import"./isArguments-D_mRQkS-.js";import"./useAnimationId-BPrpuoVM.js";import"./Cross-BD_7WwUS.js";import"./Rectangle-6OgNeWw3.js";import"./util-Dxo8gN5i.js";import"./Sector-HTi6q7Vt.js";import"./getRadiusAndStrokeWidthFromDot-lFE0Sdiq.js";import"./useZoomAwareAnimation-DCmaTrGd.js";import"./dataEntryStyles-6Hj-cOnp.js";import"./ActivePoints-CPdV1BuE.js";import"./Dot-Bb0fXrp4.js";import"./activeStyles-BsQLe82X.js";import"./ErrorBarContext-BtQiw6D0.js";import"./SetGraphicalItem-DSTcatri.js";import"./ActiveShapeUtils-B6G3x3nE.js";import"./useEffectiveDataKey-Dr1hm28L.js";import"./step-DCaKMN7e.js";const Ht={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let i=1,S=m.length;i<S;++i){let b=0;const r=m[i-1],a=m[i];if(p(r.x)&&p(r.y)&&p(a.x)&&p(a.y)){let e=Math.abs(r.x-a.x);const g=(a.x-r.x)/e,u=(a.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${i}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},s={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Jt=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
