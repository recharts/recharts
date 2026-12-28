import{R as r}from"./iframe-DF1Q3x1o.js";import{R as c}from"./zIndexSlice-oiyVUOqB.js";import{C as d}from"./ComposedChart-wkRvUEpp.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-CqO12-4H.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CpJgX_s3.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CxbCpZ-b.js";import"./index-B5MtOvdU.js";import"./index-BhSfkske.js";import"./RechartsWrapper-CjlYmymF.js";import"./axisSelectors-BU7H0wBM.js";import"./viewport-BgcJCGYP.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-bbrzqV2B.js";import"./index-B9CVoIY6.js";import"./renderedTicksSlice-CDknNQz1.js";import"./index-GInvtDBq.js";import"./fillDefinitions-uUVGEANC.js";import"./CartesianChart-CO6yCT0y.js";import"./chartDataContext-DTdOGR52.js";import"./CategoricalChart-vjj6AyY0.js";import"./once-Cymp7K-m.js";import"./Layer-C4Z2nVZV.js";import"./dataEntryStyles-DQXv0YSL.js";import"./Label-DxcElzn6.js";import"./Text-Xz3CCXFI.js";import"./ZIndexLayer-CY40Bt-a.js";import"./ActivePoints-KBh4XfmM.js";import"./Dot-DSLiZRAs.js";import"./types-6GWKGlZC.js";import"./Symbols-CktCFtrr.js";import"./symbol-Cx-i_9Mk.js";import"./path-BBMZd4YL.js";import"./activeStyles-DLqIXYEE.js";import"./useAnimationId-Bjj330Zu.js";import"./SetGraphicalItem-_xBhUG73.js";import"./useIsDotOffScreen-9007JDra.js";import"./zoomAnimationRegistry-DQcHpee-.js";import"./ActiveShapeUtils-BLP-dgyN.js";import"./Curve-DaNfDEha.js";import"./step-DgmXuU0c.js";import"./useEffectiveDataKey-CCbA0fo_.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <ComposedChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={coordinateWithValueData}>
          <Area dataKey="y" isAnimationActive={false} label={renderLabel} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(p=(a=t.parameters)==null?void 0:a.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,st as __namedExportsOrder,pt as default};
