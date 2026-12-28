import{R as t}from"./iframe-B1LV-w8m.js";import{R as D,l as p}from"./zIndexSlice-B0OGSED5.js";import{L as v}from"./LineChartArgs-BLaR67-W.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-C9FcOHX8.js";import{C as M}from"./CartesianGrid-BDBknbed.js";import{X as $}from"./XAxis-CqEQQz8u.js";import{Y as I}from"./YAxis-ihEpXTQA.js";import{L as O}from"./Legend-CKam1EkQ.js";import{T as W}from"./Tooltip-DPcwVW0o.js";import{L as f}from"./Line-B5Nmqrn5.js";import{C as X}from"./Curve-D27YM33D.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-O1k858VD.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dyp2h4E9.js";import"./index-B1bO65t-.js";import"./index-XJMeoYGw.js";import"./RechartsWrapper-MU3OELFR.js";import"./axisSelectors-ckwnIhlc.js";import"./viewport-BqXyO_Og.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Bj-WiXNO.js";import"./index-CSwkdj7o.js";import"./renderedTicksSlice-DAkR2L8m.js";import"./index-Dva1maGe.js";import"./fillDefinitions-CgXazH7Q.js";import"./CartesianChart-QesYBiFH.js";import"./chartDataContext-B6sCqTpq.js";import"./CategoricalChart-B8grTnwz.js";import"./getTicks-DC-myTE2.js";import"./Text-DodJ1nAo.js";import"./ZIndexLayer-BUDMFh6x.js";import"./CartesianAxis-FyLOsSu-.js";import"./tags-1ets24TJ.js";import"./Layer-B-k_7z2h.js";import"./Label-d0XuY6xD.js";import"./types-DTyln5u5.js";import"./zoomAnimationRegistry-CLdVDVb2.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-B-VRZJdm.js";import"./symbol--sxFiwWu.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useAnimationId-RMq_t0rB.js";import"./Cross-CHF--YJM.js";import"./Rectangle-D4XsXd0l.js";import"./util-Dxo8gN5i.js";import"./Sector-D4pAqF7U.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-CrEFguW3.js";import"./ActivePoints-CyrX8Dr0.js";import"./Dot-DzCAGCMC.js";import"./activeStyles-BpemluXj.js";import"./ErrorBarContext-DUnkHygN.js";import"./SetGraphicalItem-B-S5dX3Q.js";import"./useIsDotOffScreen-D8KtWm5R.js";import"./ActiveShapeUtils-DRUkJBKY.js";import"./useEffectiveDataKey-DKeyEawm.js";import"./step-BltuS9Ny.js";const Ht={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let i=1,S=m.length;i<S;++i){let b=0;const r=m[i-1],a=m[i];if(p(r.x)&&p(r.y)&&p(a.x)&&p(a.y)){let e=Math.abs(r.x-a.x);const g=(a.x-r.x)/e,u=(a.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${i}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},s={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Jt=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
