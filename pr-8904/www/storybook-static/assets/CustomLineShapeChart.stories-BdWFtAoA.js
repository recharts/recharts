import{R as t}from"./iframe-DF1Q3x1o.js";import{R as D,l as p}from"./zIndexSlice-oiyVUOqB.js";import{L as v}from"./LineChartArgs-BLaR67-W.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-CbJ7JGuU.js";import{C as M}from"./CartesianGrid-BmzlinnS.js";import{X as $}from"./XAxis-CvupyN7D.js";import{Y as I}from"./YAxis-DzvfisEN.js";import{L as O}from"./Legend-cm3wF78P.js";import{T as W}from"./Tooltip-DINgshOH.js";import{L as f}from"./Line-eUTi_iWF.js";import{C as X}from"./Curve-DaNfDEha.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CpJgX_s3.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CxbCpZ-b.js";import"./index-B5MtOvdU.js";import"./index-BhSfkske.js";import"./RechartsWrapper-CjlYmymF.js";import"./axisSelectors-BU7H0wBM.js";import"./viewport-BgcJCGYP.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-bbrzqV2B.js";import"./index-B9CVoIY6.js";import"./renderedTicksSlice-CDknNQz1.js";import"./index-GInvtDBq.js";import"./fillDefinitions-uUVGEANC.js";import"./CartesianChart-CO6yCT0y.js";import"./chartDataContext-DTdOGR52.js";import"./CategoricalChart-vjj6AyY0.js";import"./getTicks-Ckga1Uux.js";import"./Text-Xz3CCXFI.js";import"./ZIndexLayer-CY40Bt-a.js";import"./CartesianAxis-Bl6Ermxa.js";import"./tags-1ets24TJ.js";import"./Layer-C4Z2nVZV.js";import"./Label-DxcElzn6.js";import"./types-6GWKGlZC.js";import"./zoomAnimationRegistry-DQcHpee-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-CktCFtrr.js";import"./symbol-Cx-i_9Mk.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useAnimationId-Bjj330Zu.js";import"./Cross-BuVXr-rF.js";import"./Rectangle-CA2V-kDN.js";import"./util-Dxo8gN5i.js";import"./Sector-Dr04IW8f.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-DQXv0YSL.js";import"./ActivePoints-KBh4XfmM.js";import"./Dot-DSLiZRAs.js";import"./activeStyles-DLqIXYEE.js";import"./ErrorBarContext-BDYUl74x.js";import"./SetGraphicalItem-_xBhUG73.js";import"./useIsDotOffScreen-9007JDra.js";import"./ActiveShapeUtils-BLP-dgyN.js";import"./useEffectiveDataKey-CCbA0fo_.js";import"./step-DgmXuU0c.js";const Ht={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let i=1,S=m.length;i<S;++i){let b=0;const r=m[i-1],a=m[i];if(p(r.x)&&p(r.y)&&p(a.x)&&p(a.y)){let e=Math.abs(r.x-a.x);const g=(a.x-r.x)/e,u=(a.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${i}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},s={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Jt=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
