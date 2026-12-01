import{R as r}from"./iframe-CQuaaQSv.js";import{R as c}from"./zIndexSlice-C5I-uEoH.js";import{C as d}from"./ComposedChart-DWVs4jV5.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-p0e-9DFr.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dprj5PkH.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-pvC8BMuV.js";import"./index-Bem2MteB.js";import"./index-Cwr4otIo.js";import"./RechartsWrapper-Dwz3ECS1.js";import"./axisSelectors-BJIIFl54.js";import"./polarAxisSelectors-CGtyaYM2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BbHLbzU6.js";import"./index-CzxOIivO.js";import"./index-DUk2H0h2.js";import"./renderedTicksSlice-wbpwCAkG.js";import"./index-ShFesvcg.js";import"./fillDefinitions-DBX3Yw5f.js";import"./CartesianChart-DjBIsyA2.js";import"./chartDataContext-jpYIoNkJ.js";import"./CategoricalChart-DhRBBf0O.js";import"./getRadiusAndStrokeWidthFromDot-CO3CkPcv.js";import"./Layer-GLRo6Owp.js";import"./dataEntryStyles-CCzpohsb.js";import"./Label-C3fvmerU.js";import"./Text-C8B-NUiD.js";import"./ZIndexLayer-eVgYGXZX.js";import"./ActivePoints-Buh4mopN.js";import"./Dot-DXg1Zydw.js";import"./types-owfhHpOI.js";import"./activeStyles-Bu2Fpkow.js";import"./useAnimationId-CVfQoKGE.js";import"./Symbols-CIeAZCS1.js";import"./symbol-ML8ApK38.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-C7m07YTX.js";import"./ActiveShapeUtils-Cy83hYLz.js";import"./Curve-DfIS4ImX.js";import"./step-FQ1TZDPI.js";import"./useZoomAwareAnimation-7qGZkiyF.js";import"./useEffectiveDataKey-D3qaHpoL.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
