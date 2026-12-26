import{R as t}from"./iframe-Cg34QP0E.js";import{R as D,l as p}from"./zIndexSlice-o_ydolPm.js";import{L as v}from"./LineChartArgs-BLaR67-W.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-CKwNEvCV.js";import{C as M}from"./CartesianGrid-aBYzn6wp.js";import{X as $}from"./XAxis-Ccgo6FIq.js";import{Y as I}from"./YAxis-ctAmHZJg.js";import{L as O}from"./Legend-CiPD11lf.js";import{T as W}from"./Tooltip-CqkzCaTP.js";import{L as f}from"./Line-CLP1zkH4.js";import{C as X}from"./Curve-C4xd7hAv.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bwg6XRon.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BHbfIvP9.js";import"./index-D1mnp8TV.js";import"./index-DVnQ1xSC.js";import"./RechartsWrapper-CdiiE0Qv.js";import"./axisSelectors-iVwHn1Tt.js";import"./viewport-4b1-bpRd.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DQSH1iDz.js";import"./index-CyhyR6Pv.js";import"./renderedTicksSlice-BCxmG1eC.js";import"./index-ZpJfzT-_.js";import"./fillDefinitions-Btl3lbHv.js";import"./CartesianChart-DGB9Bl_U.js";import"./chartDataContext-T4DOmSS7.js";import"./CategoricalChart-B9nYDAcY.js";import"./getTicks-Bb1yiLGX.js";import"./Text-GkNYihnA.js";import"./ZIndexLayer-E5FvF2xW.js";import"./CartesianAxis-TnItK9eT.js";import"./tags-1ets24TJ.js";import"./Layer-n8unDU9o.js";import"./Label-DO2iwCkN.js";import"./types-B4d3IwpX.js";import"./zoomAnimationRegistry-BvJnxsnD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-qHc9WL4Z.js";import"./symbol-DnG24CMg.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useAnimationId-8qle7Olb.js";import"./Cross-CDf0S4FR.js";import"./Rectangle-C4iuPTZb.js";import"./util-Dxo8gN5i.js";import"./Sector-DZsb1xDR.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-CVwau0Ry.js";import"./ActivePoints-CZFHe38N.js";import"./Dot-CoSAWei7.js";import"./activeStyles-U039olu_.js";import"./ErrorBarContext-CKO9845O.js";import"./SetGraphicalItem-Cfi-0I8Y.js";import"./useIsDotOffScreen-CSK0n7CR.js";import"./ActiveShapeUtils-CmLwPyt0.js";import"./useEffectiveDataKey-DIoVoKNQ.js";import"./step-B5gJUX_Y.js";const Ht={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let i=1,S=m.length;i<S;++i){let b=0;const r=m[i-1],a=m[i];if(p(r.x)&&p(r.y)&&p(a.x)&&p(a.y)){let e=Math.abs(r.x-a.x);const g=(a.x-r.x)/e,u=(a.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${i}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},s={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Jt=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
