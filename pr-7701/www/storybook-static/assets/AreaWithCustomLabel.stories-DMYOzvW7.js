import{R as r}from"./iframe-CO3UCSAc.js";import{R as c}from"./zIndexSlice-d6pTsHzp.js";import{C as d}from"./ComposedChart-Hyz0udBU.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DGDFmubR.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CM3ZDzuK.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-C-Puf2OE.js";import"./index-BEKGBnKF.js";import"./index-DuNkki4X.js";import"./RechartsWrapper-CE8GNbIV.js";import"./axisSelectors-CuuzA6sc.js";import"./polarAxisSelectors-BZzT8Pvg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-wtMlVfUj.js";import"./index-BfD2oU_C.js";import"./index-D4QkNt6n.js";import"./renderedTicksSlice-Br1wHPHE.js";import"./index-Da_L_DUA.js";import"./fillDefinitions-X7wLCVrW.js";import"./CartesianChart-BpLXo0Nw.js";import"./chartDataContext-Be6nBYjg.js";import"./CategoricalChart-y-juOPtK.js";import"./getRadiusAndStrokeWidthFromDot-BXbJvv-o.js";import"./Layer-BBXpV0x3.js";import"./dataEntryStyles-BjzduAmI.js";import"./Label-BAdXAjJe.js";import"./Text-C-CTzMyY.js";import"./ZIndexLayer-B-kJykiW.js";import"./ActivePoints-uR3lTmc9.js";import"./Dot-flVmehON.js";import"./types-hONSiQOL.js";import"./activeStyles-BJlQaeO2.js";import"./useAnimationId-B-UBeroE.js";import"./Symbols-BBdcxskV.js";import"./symbol-BGF8vDse.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DUS8Q7p8.js";import"./ActiveShapeUtils-CEPZ9GUj.js";import"./Curve-Cpzo8JtF.js";import"./step-BJ9sisGC.js";import"./useEffectiveDataKey-ClEGG6tV.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
