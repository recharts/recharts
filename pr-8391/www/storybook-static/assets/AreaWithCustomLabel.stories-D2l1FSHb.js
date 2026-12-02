import{R as r}from"./iframe-DLdkDnCo.js";import{R as c}from"./zIndexSlice-Dkxmzuly.js";import{C as d}from"./ComposedChart-BDHVx-2C.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-Bu366WvG.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B-waWfWq.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CqYd7dE-.js";import"./index-C5h5c_0Q.js";import"./index-BAya1W3M.js";import"./RechartsWrapper-svEf-cqP.js";import"./axisSelectors--PkBx_9V.js";import"./polarAxisSelectors-JOYQy9ew.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DE8IlF0-.js";import"./index-BFMZA2NY.js";import"./index-AMMkQQTt.js";import"./renderedTicksSlice-CkKaQujs.js";import"./index-HO_UXn7o.js";import"./fillDefinitions-HZHSpTxS.js";import"./CartesianChart-igCvUYhL.js";import"./chartDataContext-GiBhSgwG.js";import"./CategoricalChart-D-XAn0iW.js";import"./getRadiusAndStrokeWidthFromDot-DVzuFemX.js";import"./Layer-BNobHra9.js";import"./dataEntryStyles-BamHPgQi.js";import"./Label-BJDHvkpg.js";import"./Text-Ch06TSio.js";import"./ZIndexLayer-HC7k9Zo4.js";import"./ActivePoints-DAECKCKy.js";import"./Dot-BcbZiXMd.js";import"./types-Ck9_oUHR.js";import"./activeStyles-DBnmA3U5.js";import"./useAnimationId-BX-KYjYl.js";import"./Symbols-LOqBwCyL.js";import"./symbol-Cld_M3tj.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CxQOfdKS.js";import"./ActiveShapeUtils-BKQhu6ya.js";import"./Curve-B9qEJMve.js";import"./step-vmui0ACo.js";import"./useZoomAwareAnimation--mmaRD6B.js";import"./useEffectiveDataKey-DSw7KNlT.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(p=(a=t.parameters)==null?void 0:a.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,pt as __namedExportsOrder,at as default};
