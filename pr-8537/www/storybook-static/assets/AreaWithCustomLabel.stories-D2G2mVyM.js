import{R as r}from"./iframe-yFxndowK.js";import{R as c}from"./zIndexSlice-BBIWN-GI.js";import{C as d}from"./ComposedChart-O2qiSKL6.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DrSeo5Qa.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-W3OMmxod.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-B7HtNu47.js";import"./index-DAPunmsO.js";import"./index-BLFldjyt.js";import"./RechartsWrapper-COlhSi04.js";import"./axisSelectors-4hDmUW9A.js";import"./polarAxisSelectors-DmfQnUKM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DwKCI3nQ.js";import"./index-tBYA-U_2.js";import"./renderedTicksSlice-Cmb2WjEW.js";import"./index-2JF6q8ml.js";import"./fillDefinitions-Bu72MxTp.js";import"./CartesianChart-40N3rhwO.js";import"./chartDataContext-C0IICFYt.js";import"./CategoricalChart-Ba_3mGtM.js";import"./getRadiusAndStrokeWidthFromDot-Bs8RKCAO.js";import"./Layer-IjQ2Gg7z.js";import"./dataEntryStyles-BnmJifg4.js";import"./Label-uHM-iDtn.js";import"./Text-CoXyO2pF.js";import"./ZIndexLayer-DLVFilzh.js";import"./ActivePoints-Dchhf8TC.js";import"./Dot-8xECrmlG.js";import"./types-DfM4SGLD.js";import"./activeStyles-DWrYPpWR.js";import"./useAnimationId-CdBniuIs.js";import"./Symbols-D4tQZZo2.js";import"./symbol-Bl_0yEbX.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CzbkjPEY.js";import"./ActiveShapeUtils-Dc8EXbfO.js";import"./Curve-gd6n7raO.js";import"./step-D7nps890.js";import"./useEffectiveDataKey-D0X-dGIu.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,mt as __namedExportsOrder,at as default};
