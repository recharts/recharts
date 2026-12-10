import{R as r}from"./iframe-CHQYOZhB.js";import{R as c}from"./zIndexSlice-DYwvyUJ9.js";import{C as d}from"./ComposedChart-D5L8LTXn.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-BdY8eAPG.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BSAmY9P5.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DQ1BRsQ8.js";import"./index-C5RyAP1m.js";import"./index-_AC1cgI0.js";import"./RechartsWrapper-DDSrr1to.js";import"./axisSelectors-DiUNeKBY.js";import"./polarAxisSelectors-CZWMlBbD.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-a_EfKxQc.js";import"./index-D5V4FQqy.js";import"./renderedTicksSlice-DwqehTJc.js";import"./index-BP0MHMpF.js";import"./fillDefinitions-w-nhoJ-g.js";import"./CartesianChart-DrFfOh32.js";import"./chartDataContext-CNw7zgIn.js";import"./CategoricalChart-C0XhcWcE.js";import"./getRadiusAndStrokeWidthFromDot-BYy_jeEk.js";import"./Layer-BLrcE7t7.js";import"./dataEntryStyles-B5XmDzV4.js";import"./Label-CcbpBu04.js";import"./Text-C5VEx6IU.js";import"./ZIndexLayer-D7Mr74e8.js";import"./ActivePoints-DCGJgBIS.js";import"./Dot-DuTIlmYi.js";import"./types-DUHJoVvR.js";import"./activeStyles-B2oUy4HP.js";import"./useAnimationId-DGkpPcY6.js";import"./Symbols-BoLUGCZd.js";import"./symbol-ASjWEMxh.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-C6YiEFyx.js";import"./ActiveShapeUtils-DcroZtMY.js";import"./Curve-BnuVu8BJ.js";import"./step-BIWBC6-w.js";import"./useEffectiveDataKey-Cl-pRJ7R.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
