import{R as t}from"./iframe-hdPFbcY-.js";import{R as D,l as p}from"./zIndexSlice-Bh5N__tO.js";import{L as v}from"./LineChartArgs-B5EKjR8R.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-DEUp8wIv.js";import{C as M}from"./CartesianGrid-BMztZhtK.js";import{X as $}from"./XAxis-CJ-TJ5cy.js";import{Y as I}from"./YAxis-0IIPip05.js";import{L as O}from"./Legend-Dne39BxQ.js";import{T as W}from"./Tooltip-DGvSCqJx.js";import{L as f}from"./Line-BTBeVu8Y.js";import{C as X}from"./Curve-Chzq4-yk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C5uyN-bE.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BDg71OV-.js";import"./index-BIaM1cDm.js";import"./index-CZdupm__.js";import"./RechartsWrapper-BfTNNKhg.js";import"./axisSelectors-6GK3XYV-.js";import"./polarAxisSelectors-UCNXAzys.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Btz_Hf3i.js";import"./index-DP7_Q-Pd.js";import"./index-BWiPjUqd.js";import"./renderedTicksSlice-H9VnonxZ.js";import"./index-CDpE2rpC.js";import"./fillDefinitions-7JvgxEND.js";import"./CartesianChart-Byy-6dng.js";import"./chartDataContext-BI7yjgN3.js";import"./CategoricalChart-RA_tuGMJ.js";import"./CartesianAxis-BYZmyhE2.js";import"./Layer-tHmLPCnL.js";import"./Text-DHa1uW05.js";import"./ZIndexLayer-BZgEGgcy.js";import"./Label-B-AkeMMZ.js";import"./types-HAyPB9rN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-C_IETYVz.js";import"./symbol-CYDG1pH8.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-AbyvhC8l.js";import"./uniqBy-XF2TLSxm.js";import"./iteratee-B7o_evH6.js";import"./isArguments-D_mRQkS-.js";import"./useAnimationId-PRDkV3wl.js";import"./Cross-CL-5jRDT.js";import"./Rectangle-B8kVDqz8.js";import"./util-Dxo8gN5i.js";import"./Sector-p0M62_x1.js";import"./getRadiusAndStrokeWidthFromDot-Dky0Pvrl.js";import"./useZoomAwareAnimation-AE2F2wja.js";import"./dataEntryStyles-Dfdo-0Al.js";import"./ActivePoints-nzXz7stq.js";import"./Dot-zkRuD7Do.js";import"./activeStyles-Cugm1cdB.js";import"./ErrorBarContext-JPUoc8O8.js";import"./SetGraphicalItem-Uj7ML84N.js";import"./ActiveShapeUtils-CJjqVPJr.js";import"./useEffectiveDataKey-sL1FNxgG.js";import"./step-BLOkCHVt.js";const Ht={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let i=1,S=m.length;i<S;++i){let b=0;const r=m[i-1],a=m[i];if(p(r.x)&&p(r.y)&&p(a.x)&&p(a.y)){let e=Math.abs(r.x-a.x);const g=(a.x-r.x)/e,u=(a.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${i}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},s={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Jt=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
