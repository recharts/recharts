import{R as t}from"./iframe-nMiacrs8.js";import{R as D,l as p}from"./zIndexSlice-DmNif1nc.js";import{L as v}from"./LineChartArgs-B5EKjR8R.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-qdeME9_B.js";import{C as M}from"./CartesianGrid-Dzx7q-bh.js";import{X as $}from"./XAxis-CwvxB25c.js";import{Y as I}from"./YAxis-Dx_ICVhZ.js";import{L as O}from"./Legend-B8-yqRAa.js";import{T as W}from"./Tooltip-BVvYtKxf.js";import{L as f}from"./Line-DeDKeMno.js";import{C as X}from"./Curve-MeQKKqa9.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DNqNggf1.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-D_visZsY.js";import"./index-KWFbczgo.js";import"./index-BbFbRb-9.js";import"./RechartsWrapper-DBxIDg8D.js";import"./axisSelectors-DF6nGvTu.js";import"./polarAxisSelectors-BCN89SJz.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-D5zv6BWw.js";import"./index-CNiDvWDF.js";import"./index-rlJj8uS8.js";import"./renderedTicksSlice-7dIkrhnY.js";import"./index-Bt8EkSCk.js";import"./fillDefinitions-ClGQXH1I.js";import"./CartesianChart-DKDCiAj8.js";import"./chartDataContext-BN-foa7Q.js";import"./CategoricalChart-By-hhAZN.js";import"./CartesianAxis-CJN_j_W5.js";import"./Layer-COUlLs1Q.js";import"./Text-qNj986oQ.js";import"./ZIndexLayer-Cb9mrKBm.js";import"./Label-CysQ4fLE.js";import"./types-ByY2ZBHu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-CCT8z2H9.js";import"./symbol-CCArJhZR.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Dntldwse.js";import"./uniqBy-CIydOx1o.js";import"./iteratee-rDX0sJ-7.js";import"./isArguments-D_mRQkS-.js";import"./useAnimationId-D4fEngn0.js";import"./Cross-D3rNJOdT.js";import"./Rectangle-DNICVJya.js";import"./util-Dxo8gN5i.js";import"./Sector-YpARyfVE.js";import"./getRadiusAndStrokeWidthFromDot-BJMfbDHa.js";import"./useZoomAwareAnimation-BUdmiq1U.js";import"./dataEntryStyles-5N1G6fKS.js";import"./ActivePoints-CggwPFk5.js";import"./Dot-CGlp1HwF.js";import"./activeStyles-DE-oLPhi.js";import"./ErrorBarContext-DEZTjdse.js";import"./SetGraphicalItem-Da3mBp-n.js";import"./ActiveShapeUtils-iIiAWcXW.js";import"./useEffectiveDataKey-B_IjXCEy.js";import"./step-Lhe8R-Uy.js";const Ht={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let i=1,S=m.length;i<S;++i){let b=0;const r=m[i-1],a=m[i];if(p(r.x)&&p(r.y)&&p(a.x)&&p(a.y)){let e=Math.abs(r.x-a.x);const g=(a.x-r.x)/e,u=(a.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${i}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},s={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Jt=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
