import{R as r}from"./iframe-DWikqvmp.js";import{R as c}from"./zIndexSlice-DTNGBHVI.js";import{C as d}from"./ComposedChart-B-CiJ02F.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-CWS3-TJ2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-ClJ3kOxQ.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-UewDMam7.js";import"./index-DpnpWnJi.js";import"./index-txE16xgG.js";import"./RechartsWrapper-BuKqe1bu.js";import"./axisSelectors-DZj-33KK.js";import"./polarAxisSelectors-DAwbBHQ2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CX9D6-2W.js";import"./index-CxzLPvWJ.js";import"./index-oJHWqKnp.js";import"./renderedTicksSlice-CRAjagEd.js";import"./index-Bnte_b5g.js";import"./fillDefinitions-CbDasDhG.js";import"./CartesianChart-vEbMLi9z.js";import"./chartDataContext-BxqmzaHj.js";import"./CategoricalChart-D8T47uEZ.js";import"./getRadiusAndStrokeWidthFromDot-BkPsH2to.js";import"./Layer-vd2ArqB9.js";import"./dataEntryStyles-YWzxg0X7.js";import"./Label-CUnUZJzX.js";import"./Text-DE2WDKWu.js";import"./ZIndexLayer-Dl8-v2M1.js";import"./ActivePoints-Bi7YhoLZ.js";import"./Dot-kSqdu4eh.js";import"./types-DIDYRyH8.js";import"./activeStyles-DrPRUpKO.js";import"./useAnimationId-DB5S-xQy.js";import"./Symbols-CUoyEaoD.js";import"./symbol-CaHCjlsF.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CwVOcWVL.js";import"./ActiveShapeUtils-vYkIrlZq.js";import"./Curve-EnMgUOBp.js";import"./step-0sUE2A1A.js";import"./useZoomAwareAnimation-zwK7HmdI.js";import"./useEffectiveDataKey-Bl8AueY1.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
