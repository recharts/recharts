import{R as r}from"./iframe-B_NmAODX.js";import{R as c}from"./zIndexSlice-ClRJZ3Mt.js";import{C as d}from"./ComposedChart-BXsAgxBb.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-D_3Dzgg4.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dk4uZvN4.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BBBcIDzG.js";import"./index-B-Gs1CZ-.js";import"./index-CPJTj4mT.js";import"./RechartsWrapper-BEpoXhiC.js";import"./axisSelectors-SV2IKpms.js";import"./polarAxisSelectors-ChBMfYOY.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-73QvUf73.js";import"./index-D-3roin6.js";import"./index-DENQp1kg.js";import"./renderedTicksSlice-DNNdiXWj.js";import"./index-yaJk9E-N.js";import"./fillDefinitions-w-Y0wSDQ.js";import"./CartesianChart-BPbP_yBa.js";import"./chartDataContext-D2D7aX4n.js";import"./CategoricalChart-BuV-yIqY.js";import"./getRadiusAndStrokeWidthFromDot-DZQ0qFJq.js";import"./Layer-BEMo-E78.js";import"./dataEntryStyles-CiwmXCqG.js";import"./Label-BJsND3OJ.js";import"./Text-1l6lXAfF.js";import"./ZIndexLayer-BQu19ELK.js";import"./ActivePoints-DTsJYmMu.js";import"./Dot-CUiZViY2.js";import"./types--ZMhxn0l.js";import"./activeStyles-BWi4cPw7.js";import"./useAnimationId-Dd8zO8vN.js";import"./Symbols-DlHKEV7_.js";import"./symbol-GjD_mDXz.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BIfHOcTv.js";import"./ActiveShapeUtils-B8KYFem6.js";import"./Curve-Dpa6MVyB.js";import"./step-8LPK0Qfu.js";import"./useZoomAwareAnimation-CkhF_NyA.js";import"./useEffectiveDataKey-CrzFZ-dC.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
