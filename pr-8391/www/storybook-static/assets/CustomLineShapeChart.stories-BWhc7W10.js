import{R as t}from"./iframe-DLdkDnCo.js";import{R as D,l as p}from"./zIndexSlice-Dkxmzuly.js";import{L as v}from"./LineChartArgs-_4Tl32i6.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-B9elR8Dn.js";import{C as M}from"./CartesianGrid-Bpm-X18W.js";import{X as $}from"./XAxis-DiMSl5Xr.js";import{Y as I}from"./YAxis-0ZMEJ-x-.js";import{L as O}from"./Legend-Ba_ElKst.js";import{T as W}from"./Tooltip-c5JWUggd.js";import{L as f}from"./Line-D9WQO2QI.js";import{C as X}from"./Curve-B9qEJMve.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B-waWfWq.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CqYd7dE-.js";import"./index-C5h5c_0Q.js";import"./index-BAya1W3M.js";import"./RechartsWrapper-svEf-cqP.js";import"./axisSelectors--PkBx_9V.js";import"./polarAxisSelectors-JOYQy9ew.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DE8IlF0-.js";import"./index-BFMZA2NY.js";import"./index-AMMkQQTt.js";import"./renderedTicksSlice-CkKaQujs.js";import"./index-HO_UXn7o.js";import"./fillDefinitions-HZHSpTxS.js";import"./CartesianChart-igCvUYhL.js";import"./chartDataContext-GiBhSgwG.js";import"./CategoricalChart-D-XAn0iW.js";import"./CartesianAxis-O8_cpzUv.js";import"./Layer-BNobHra9.js";import"./Text-Ch06TSio.js";import"./ZIndexLayer-HC7k9Zo4.js";import"./Label-BJDHvkpg.js";import"./types-Ck9_oUHR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-LOqBwCyL.js";import"./symbol-Cld_M3tj.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-8mmxBOsn.js";import"./uniqBy-Cn1g9Wt8.js";import"./iteratee-IWMBO_rT.js";import"./isArguments-D_mRQkS-.js";import"./useAnimationId-BX-KYjYl.js";import"./Cross-d9g0M_wt.js";import"./Rectangle-B-IV2Ban.js";import"./util-Dxo8gN5i.js";import"./Sector-CSU1lEYU.js";import"./getRadiusAndStrokeWidthFromDot-DVzuFemX.js";import"./useZoomAwareAnimation--mmaRD6B.js";import"./dataEntryStyles-BamHPgQi.js";import"./ActivePoints-DAECKCKy.js";import"./Dot-BcbZiXMd.js";import"./activeStyles-DBnmA3U5.js";import"./ErrorBarContext-CjTWPL8a.js";import"./SetGraphicalItem-CxQOfdKS.js";import"./ActiveShapeUtils-BKQhu6ya.js";import"./useEffectiveDataKey-DSw7KNlT.js";import"./step-vmui0ACo.js";const Ht={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let i=1,S=m.length;i<S;++i){let b=0;const r=m[i-1],a=m[i];if(p(r.x)&&p(r.y)&&p(a.x)&&p(a.y)){let e=Math.abs(r.x-a.x);const g=(a.x-r.x)/e,u=(a.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${i}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},s={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Jt=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
