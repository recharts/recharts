import{R as r}from"./iframe-f0HxxrqW.js";import{R as c}from"./zIndexSlice-BTVUmKeU.js";import{C as d}from"./ComposedChart-CnqasBxY.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DbFs2Lud.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BRr6-teP.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-D2Xbvp-V.js";import"./index-DrNcpe6Q.js";import"./index-B8Lg6NNm.js";import"./RechartsWrapper-5XSQkfl4.js";import"./axisSelectors-BUtUTV9K.js";import"./polarAxisSelectors-BKJl6NwQ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BNyhd-wt.js";import"./index-CWyAWiiY.js";import"./index-BP74Nn7S.js";import"./renderedTicksSlice-CEljSRD4.js";import"./index-BwChqF0G.js";import"./fillDefinitions-BAy4h8v8.js";import"./CartesianChart-DxWP8pZj.js";import"./chartDataContext-DRjEOACc.js";import"./CategoricalChart-6BHWZPJt.js";import"./getRadiusAndStrokeWidthFromDot-BkF81YqF.js";import"./Layer-CwPlipjg.js";import"./dataEntryStyles-CoU7Z17r.js";import"./Label-pbaHi5f-.js";import"./Text-xeMH39xZ.js";import"./ZIndexLayer-BXLg0_J2.js";import"./ActivePoints-BjMhQTvQ.js";import"./Dot-DagspBBc.js";import"./types-BKUbPqL9.js";import"./activeStyles-grvlLVUo.js";import"./useAnimationId-DQWnEbjO.js";import"./Symbols-DzPG1Cv4.js";import"./symbol-DXkpMofQ.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DYYQKq1K.js";import"./ActiveShapeUtils-DXrAzLGt.js";import"./Curve-C6xhgOnw.js";import"./step-DdbdCXaG.js";import"./useZoomAwareAnimation-Bu6H6zhx.js";import"./useEffectiveDataKey-BfQ57glJ.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
