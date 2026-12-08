import{R as r}from"./iframe-BCcMQ2ut.js";import{R as c}from"./zIndexSlice-CKP2AXoK.js";import{C as d}from"./ComposedChart-CVCHlkbU.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-BJtrpCic.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-s5EMRamN.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-XvsCHANl.js";import"./index-9hBEY6iv.js";import"./index-DRTutiaT.js";import"./RechartsWrapper-D3D9jvoV.js";import"./axisSelectors-DO8mbJ09.js";import"./polarAxisSelectors-DsIGwpU6.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DBPR8cjJ.js";import"./index-BRHeiuaX.js";import"./index-BnCsjHGj.js";import"./renderedTicksSlice-C3LtPu6t.js";import"./index-C_htcEGH.js";import"./fillDefinitions-DGSfGEXn.js";import"./CartesianChart-iSHm5RHX.js";import"./chartDataContext-D9ShQNMg.js";import"./CategoricalChart-C8PvlCxG.js";import"./getRadiusAndStrokeWidthFromDot-B6RfUOYP.js";import"./Layer-M6kMUG6w.js";import"./dataEntryStyles-DfMS6ADY.js";import"./Label-BvBllC7r.js";import"./Text-BknqEn0V.js";import"./ZIndexLayer-Rtkmg0Yb.js";import"./ActivePoints-CZ3Hx9SF.js";import"./Dot-DS0Jq7c1.js";import"./types-DNmG5TS0.js";import"./activeStyles-DySUV1cl.js";import"./useAnimationId-CKCGrFC0.js";import"./Symbols-BhOxj5Y_.js";import"./symbol-CoO-47gu.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BqtR8YcA.js";import"./ActiveShapeUtils-3KB1XQzG.js";import"./Curve-BTkmkjs0.js";import"./step-C6lGbn7f.js";import"./useZoomAwareAnimation-W4jMN9uI.js";import"./useEffectiveDataKey-CeHVfck6.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
