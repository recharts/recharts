import{R as r}from"./iframe-CKMJOeJV.js";import{R as c}from"./zIndexSlice-BowowWZQ.js";import{C as d}from"./ComposedChart-C7dUHYeV.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-BNZRaiIJ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cu5dNeQg.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CRsnA5u2.js";import"./index-Ch2-qKbM.js";import"./index-CfHqqt8-.js";import"./RechartsWrapper-S6QvhnWJ.js";import"./axisSelectors-DVcHIbCr.js";import"./polarAxisSelectors-Diz4bXtK.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-W9YKZG52.js";import"./index-4JoHcLgc.js";import"./index-QUMGj96c.js";import"./renderedTicksSlice-8gNpRCZx.js";import"./index-CQ4de5om.js";import"./fillDefinitions-tNIqIIiM.js";import"./CartesianChart-B8lz9SED.js";import"./chartDataContext-unc28mDj.js";import"./CategoricalChart-Dg2KcAPX.js";import"./getRadiusAndStrokeWidthFromDot-BUrZdoYM.js";import"./Layer-4zao4VCJ.js";import"./dataEntryStyles-MtPEmRD-.js";import"./Label-CLCn3YXH.js";import"./Text-DqFQfrj8.js";import"./ZIndexLayer-BM_MvMEU.js";import"./ActivePoints-BV52Nj1f.js";import"./Dot-DRo6mmMO.js";import"./types-Bv-2UJcW.js";import"./activeStyles-rRgCVYOI.js";import"./useAnimationId-DAgGIdW9.js";import"./Symbols-CAIctr_a.js";import"./symbol-DQG3O3V0.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-D6qtTAug.js";import"./ActiveShapeUtils-BbUn4DnO.js";import"./Curve-Dy83wjen.js";import"./step-Bgp__kIG.js";import"./useZoomAwareAnimation-C4WgXsvk.js";import"./useEffectiveDataKey-Dsr2DoWu.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
