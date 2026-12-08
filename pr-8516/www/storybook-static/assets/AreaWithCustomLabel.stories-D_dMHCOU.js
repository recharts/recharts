import{R as r}from"./iframe-DuznBmXJ.js";import{R as c}from"./zIndexSlice-B-VWaANw.js";import{C as d}from"./ComposedChart-RcifMlrl.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DNDB46WN.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-68bRFYiJ.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DhVK2rcn.js";import"./index-DE5G51e7.js";import"./index-CFs1FYJA.js";import"./RechartsWrapper-C3GwGo3I.js";import"./axisSelectors-budk_OOT.js";import"./polarAxisSelectors-DsN9xP2F.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bt6_Dju8.js";import"./index-4KvPY20m.js";import"./index-DCq1LPDV.js";import"./renderedTicksSlice-DjS0P7KU.js";import"./index-CAhOL3hk.js";import"./fillDefinitions-O6icsZAM.js";import"./CartesianChart-DuHmtPqk.js";import"./chartDataContext-D6VqC7vo.js";import"./CategoricalChart-DdlgMLPk.js";import"./getRadiusAndStrokeWidthFromDot-BcjN-XXZ.js";import"./Layer-CzUgFq5Z.js";import"./dataEntryStyles-DuJMscG2.js";import"./Label-ReAE7ceX.js";import"./Text-6KLHsc08.js";import"./ZIndexLayer-C5glvk57.js";import"./ActivePoints-BUqKyT8q.js";import"./Dot-CFW_ly3O.js";import"./types-DFQDuy-C.js";import"./activeStyles-Dn_EGORr.js";import"./useAnimationId-BTUCrktk.js";import"./Symbols-DwBLtkmY.js";import"./symbol-3pC7BsIl.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CB9WC7S7.js";import"./ActiveShapeUtils-DuHfxl2_.js";import"./Curve-C6NOWXmM.js";import"./step-D_-2enQl.js";import"./useZoomAwareAnimation-Cu7w789F.js";import"./useEffectiveDataKey-CRNkNcSV.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
