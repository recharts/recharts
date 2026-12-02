import{R as r}from"./iframe-CF5XyI75.js";import{R as c}from"./zIndexSlice-CfrmGIeL.js";import{C as d}from"./ComposedChart-BMI9ZzT8.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-kkysKpkI.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BMsIP2S6.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-ESRbyCM1.js";import"./index-NFvLwr7T.js";import"./index-BLYVAxgf.js";import"./RechartsWrapper-C0TwWZGX.js";import"./axisSelectors-DOx5VTS_.js";import"./polarAxisSelectors-DaPeXlce.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CWBo5wWc.js";import"./index-BbzB167O.js";import"./index-DcMF2teG.js";import"./renderedTicksSlice-CYd15fzz.js";import"./index-Drn2wu1D.js";import"./fillDefinitions-kwwI7QDD.js";import"./CartesianChart-TKw9U7KK.js";import"./chartDataContext-Obn8tbtj.js";import"./CategoricalChart-U2CAnpjK.js";import"./getRadiusAndStrokeWidthFromDot-DvGNgLrk.js";import"./Layer-hnVGZR9e.js";import"./dataEntryStyles-C0Sjrwtk.js";import"./Label-CBzxLBfr.js";import"./Text-D55MujJ5.js";import"./ZIndexLayer-Bqnx97DK.js";import"./ActivePoints-C7IX_AFy.js";import"./Dot-UuY9XIID.js";import"./types-V6DEH4uW.js";import"./activeStyles-BfQERbuF.js";import"./useAnimationId-CLkGj-D_.js";import"./Symbols-ChKPAoQT.js";import"./symbol-Du9i6XtK.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-UwIJEjn1.js";import"./ActiveShapeUtils-CivWTDfY.js";import"./Curve-CGQPy5Gc.js";import"./step-CxESgOY9.js";import"./useZoomAwareAnimation-Bad01wV9.js";import"./useEffectiveDataKey-BVjkEsr5.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
