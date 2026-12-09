import{R as r}from"./iframe-DyHKNaMK.js";import{R as c}from"./zIndexSlice-BlcmPhMi.js";import{C as d}from"./ComposedChart-C0OUV0CE.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-BsDs31a_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C4DL3ybz.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-BZX0tr8e.js";import"./index-1fhb19Rb.js";import"./index-CaLsCO79.js";import"./RechartsWrapper-Bo5hHSF6.js";import"./axisSelectors-BhaTcKSs.js";import"./polarAxisSelectors-CCOI8frb.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BzAB-CPY.js";import"./index-DnYuFd0J.js";import"./renderedTicksSlice-C_JI-UEZ.js";import"./index-20-QTE1-.js";import"./fillDefinitions-CCvaCytZ.js";import"./CartesianChart-DTDcxvoU.js";import"./chartDataContext-CI86d71_.js";import"./CategoricalChart-DEy-o97x.js";import"./getRadiusAndStrokeWidthFromDot-rGJD8Yod.js";import"./Layer-CRSFQson.js";import"./dataEntryStyles-CjAPjED6.js";import"./Label-BAqIxeys.js";import"./Text-BEmQTkHG.js";import"./ZIndexLayer-DUlP2W9e.js";import"./ActivePoints-D82duBXn.js";import"./Dot-CgcHvNEp.js";import"./types-Hb2DYnXt.js";import"./activeStyles-Oy7x7z-o.js";import"./useAnimationId-CVSp02To.js";import"./Symbols-UNi2EuAI.js";import"./symbol-DTpHXndG.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-oFD7cs0X.js";import"./ActiveShapeUtils-DSuDYUj9.js";import"./Curve-n9C-wtq4.js";import"./step-BiyKUkmx.js";import"./useEffectiveDataKey-KManJDKP.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
