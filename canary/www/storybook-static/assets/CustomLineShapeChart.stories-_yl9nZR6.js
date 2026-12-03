import{R as t}from"./iframe-de_iHg7s.js";import{R as D,l as p}from"./zIndexSlice-BxYYqZ07.js";import{L as v}from"./LineChartArgs-B5EKjR8R.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-CEOyXW0w.js";import{C as M}from"./CartesianGrid-BrtqsWJy.js";import{X as $}from"./XAxis-CaU4Jfox.js";import{Y as I}from"./YAxis-BAUXbMMh.js";import{L as O}from"./Legend-Bs6g9VCR.js";import{T as W}from"./Tooltip-DWwUZdF6.js";import{L as f}from"./Line-YuHl-Tke.js";import{C as X}from"./Curve-BXFWVWVT.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B3y8yVXc.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-D33U7jXK.js";import"./index-DVX_qNoT.js";import"./index-DSF_1H5X.js";import"./RechartsWrapper-Bq99EamB.js";import"./axisSelectors-CNVKbFNz.js";import"./polarAxisSelectors-1GuFaS2O.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DK4LpQ2Y.js";import"./index-DYoePCKx.js";import"./index-CW8QIe0z.js";import"./renderedTicksSlice-AjKaEQMd.js";import"./index-Ck8bdvFQ.js";import"./fillDefinitions-CPXFx2mX.js";import"./CartesianChart-9gDdvWTT.js";import"./chartDataContext-CAsA25n0.js";import"./CategoricalChart-DAms0fKp.js";import"./CartesianAxis-Bj6NpR-L.js";import"./Layer-D47fj02h.js";import"./Text-CRBpC81N.js";import"./ZIndexLayer-DR-wNcjM.js";import"./Label-CVnnmEII.js";import"./types-DjcqQXp1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-BDOrpCEX.js";import"./symbol-CvFcjDT6.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CXQKupgw.js";import"./uniqBy-B4c4IAOS.js";import"./iteratee-CHWOz5-R.js";import"./isArguments-D_mRQkS-.js";import"./useAnimationId-DG6sRNYx.js";import"./Cross-C_ZsxmKe.js";import"./Rectangle-CgiK43hB.js";import"./util-Dxo8gN5i.js";import"./Sector-BpG0b3p5.js";import"./getRadiusAndStrokeWidthFromDot-C1S3NjuI.js";import"./useZoomAwareAnimation-CpHDTsTc.js";import"./dataEntryStyles-B2IS8F-8.js";import"./ActivePoints-Bi29oxuk.js";import"./Dot-CHRS3fO4.js";import"./activeStyles-C0nKBMtR.js";import"./ErrorBarContext-DAmuLl83.js";import"./SetGraphicalItem-DnfpyR3Q.js";import"./ActiveShapeUtils-BT3KYPD3.js";import"./useEffectiveDataKey-C2sXqLJq.js";import"./step-BNKaQq0S.js";const Ht={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let i=1,S=m.length;i<S;++i){let b=0;const r=m[i-1],a=m[i];if(p(r.x)&&p(r.y)&&p(a.x)&&p(a.y)){let e=Math.abs(r.x-a.x);const g=(a.x-r.x)/e,u=(a.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${i}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},s={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Jt=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
