import{R as r}from"./iframe-ANRnBaYR.js";import{R as c}from"./zIndexSlice-ChdA3aSo.js";import{C as d}from"./ComposedChart-BhDjmFYx.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-Cloe5vTZ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BA9EaGCA.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DXAOHN4q.js";import"./index-BEGqseJB.js";import"./index-dxytBu9A.js";import"./RechartsWrapper-Bc_dFFQY.js";import"./axisSelectors-Dg0s-4bx.js";import"./polarAxisSelectors-CdfCJQGz.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C9c-wZ-h.js";import"./index-BXhBpTWg.js";import"./renderedTicksSlice-DwghwoUa.js";import"./index-8wH0eHaf.js";import"./fillDefinitions-RlEYvLAc.js";import"./CartesianChart-BO8PDuvi.js";import"./chartDataContext-B_lwsAvo.js";import"./CategoricalChart-NoOmZ4ec.js";import"./getRadiusAndStrokeWidthFromDot-YhLdjZTb.js";import"./Layer-G4ZqHH_B.js";import"./dataEntryStyles-Bn9Vh9TW.js";import"./Label-CtkxQCuc.js";import"./Text-DokwjaV-.js";import"./ZIndexLayer-BuFVHUgU.js";import"./ActivePoints-DMEgcQmI.js";import"./Dot-3ufUc1co.js";import"./types-BfKFHdU-.js";import"./activeStyles-DmA3TvNk.js";import"./useAnimationId-VTG1T1Wg.js";import"./Symbols-C0_AD36Q.js";import"./symbol-DcHmrwTI.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-hLnk-UkY.js";import"./ActiveShapeUtils-CCy27k09.js";import"./Curve-Bbrqb1Gf.js";import"./step-9VfKXfnn.js";import"./useEffectiveDataKey-DaZDRnKh.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
