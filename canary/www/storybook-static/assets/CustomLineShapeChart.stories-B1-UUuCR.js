import{R as t}from"./iframe-DfjJYGTg.js";import{R as D,l as p}from"./zIndexSlice-CQfMCuhH.js";import{L as v}from"./LineChartArgs-C6kzjQAk.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-D8vTfx90.js";import{C as M}from"./CartesianGrid-IJaFE5kh.js";import{X as $}from"./XAxis-BMPNbOzF.js";import{Y as I}from"./YAxis-Biav-Mvg.js";import{L as O}from"./Legend-tBCktTLq.js";import{T as W}from"./Tooltip-BKnIEZf1.js";import{L as f}from"./Line-tgnELAxu.js";import{C as X}from"./Curve-Bh3l21kP.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DjQa5-w1.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Dja2qD2Z.js";import"./index-DLiVfZ2W.js";import"./index-BxvR_YGV.js";import"./RechartsWrapper-C7dktUaY.js";import"./axisSelectors-DCRV_GaE.js";import"./polarAxisSelectors-_7AGvaHa.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CxCxHG5r.js";import"./index-DiR3BzbP.js";import"./index-Bkh14Vbm.js";import"./renderedTicksSlice-D_HV0mkP.js";import"./index-Cx4rkML3.js";import"./fillDefinitions-0UAh8ZQW.js";import"./CartesianChart-Bil_lTjC.js";import"./chartDataContext-BO9a12oX.js";import"./CategoricalChart-C64VISuP.js";import"./CartesianAxis-BtcnveBE.js";import"./Layer-S1buH47x.js";import"./Text-Do_eUkW_.js";import"./ZIndexLayer-Dk3-x2Da.js";import"./Label-D6kZGfa2.js";import"./types-BfWLb-1E.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-CQGkd0Qp.js";import"./symbol-DduyAikt.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-D4DI2p5W.js";import"./uniqBy-DRtmFKK2.js";import"./iteratee-B7MsWR_D.js";import"./isArguments-D_mRQkS-.js";import"./useAnimationId-CjdXgNhN.js";import"./Cross-Dm69El9m.js";import"./Rectangle-BMG0z877.js";import"./util-Dxo8gN5i.js";import"./Sector-DemwfIM4.js";import"./getRadiusAndStrokeWidthFromDot-1ZYYksrv.js";import"./useZoomAwareAnimation-DS4iTHme.js";import"./dataEntryStyles-CPJmlH2W.js";import"./ActivePoints-CVqYTrGg.js";import"./Dot-DkrcSyGe.js";import"./activeStyles-DLg0t3p_.js";import"./ErrorBarContext-BYPKjOnh.js";import"./SetGraphicalItem-DtvPyFE2.js";import"./ActiveShapeUtils-CuLsyNRh.js";import"./useEffectiveDataKey-r_8cXpYw.js";import"./step-Ckb7EF3c.js";const Ht={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let i=1,S=m.length;i<S;++i){let b=0;const r=m[i-1],a=m[i];if(p(r.x)&&p(r.y)&&p(a.x)&&p(a.y)){let e=Math.abs(r.x-a.x);const g=(a.x-r.x)/e,u=(a.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${i}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},s={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Jt=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
