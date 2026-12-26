import{R as t}from"./iframe-DsvcyyBw.js";import{R as D,l as p}from"./zIndexSlice-FpOkUw68.js";import{L as v}from"./LineChartArgs-BLaR67-W.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-DpBAfqle.js";import{C as M}from"./CartesianGrid-DeT_NfXl.js";import{X as $}from"./XAxis-D72ftAYx.js";import{Y as I}from"./YAxis-B70uaqvx.js";import{L as O}from"./Legend-UltCrHOp.js";import{T as W}from"./Tooltip-CogMei-g.js";import{L as f}from"./Line-VxSwTIoq.js";import{C as X}from"./Curve-DcmMtHPt.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BB_-JZAN.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DeLXUz1m.js";import"./index-Bca37Qjp.js";import"./index-BfAyiPRM.js";import"./RechartsWrapper-BVN4_jmV.js";import"./axisSelectors-Ce8g5UNv.js";import"./polarAxisSelectors-Buuio_Wa.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Dq7xLa7x.js";import"./index-8Lg4Csmy.js";import"./renderedTicksSlice-SqFkiZZ2.js";import"./index-DiY2t7rz.js";import"./fillDefinitions-9H15nn4R.js";import"./CartesianChart-C2GOsq9K.js";import"./chartDataContext-B5DOBG47.js";import"./CategoricalChart-AgpfXADb.js";import"./CartesianAxis-BX30EqYD.js";import"./tags-1ets24TJ.js";import"./Layer-1Mg9jwii.js";import"./Text-BEiYntMs.js";import"./ZIndexLayer-vTWdvZTG.js";import"./Label-QaGkZbQG.js";import"./types-CtVTsEBO.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-rmiUvc2i.js";import"./symbol-Cvy-gBw5.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useAnimationId-OtjbZFe5.js";import"./Cross-C8Rx0f7i.js";import"./Rectangle-DucrBNHQ.js";import"./util-Dxo8gN5i.js";import"./Sector-dxfuEr1P.js";import"./once-Cymp7K-m.js";import"./zoomAnimationRegistry-Buca8aZr.js";import"./dataEntryStyles-Mnv1HKIz.js";import"./ActivePoints-VO6FXViJ.js";import"./Dot-Ca6tpUyQ.js";import"./activeStyles-BLWZL_4Y.js";import"./ErrorBarContext-BzBEfJQH.js";import"./SetGraphicalItem-CoxLjr_P.js";import"./useIsDotOffScreen-Cq79YPwI.js";import"./ActiveShapeUtils-xrTydOH7.js";import"./useEffectiveDataKey-ByakoVs4.js";import"./step-BgXAaQbc.js";const zt={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let i=1,S=m.length;i<S;++i){let b=0;const r=m[i-1],a=m[i];if(p(r.x)&&p(r.y)&&p(a.x)&&p(a.y)){let e=Math.abs(r.x-a.x);const g=(a.x-r.x)/e,u=(a.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${i}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},s={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Ht=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
