import{R as r}from"./iframe-BolOLLeG.js";import{R as c}from"./zIndexSlice-QOs94_CR.js";import{C as d}from"./ComposedChart-FAoEqWoK.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-D2SFppIt.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DmzY2Ux5.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DeOB0Bvk.js";import"./index-CcqPOhkV.js";import"./index-Dn8uRLEU.js";import"./RechartsWrapper-DZzXQygx.js";import"./axisSelectors-DaG8gU40.js";import"./polarAxisSelectors-BFO7qubN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-hBAnySH5.js";import"./index-BxOR-aQN.js";import"./renderedTicksSlice-DboKefxg.js";import"./index-DIlzQS6S.js";import"./fillDefinitions-Xt5hZ9Rp.js";import"./CartesianChart-Cm4hG8e7.js";import"./chartDataContext-DJN6YwXn.js";import"./CategoricalChart-DkvidNqd.js";import"./getRadiusAndStrokeWidthFromDot-Cs82gnTe.js";import"./Layer-D3qv75IC.js";import"./dataEntryStyles-C_WOYYQY.js";import"./Label-DWG1xa-I.js";import"./Text-BLE6izu3.js";import"./ZIndexLayer-Ciq5irxS.js";import"./ActivePoints-D7UyjOyk.js";import"./Dot-DYUb1JwM.js";import"./types-CoWrQwE8.js";import"./activeStyles-DIwzImz2.js";import"./useAnimationId-hohNbZxP.js";import"./Symbols-BNforFvn.js";import"./symbol-B3C74wkj.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CPypnAa3.js";import"./ActiveShapeUtils-DfHfBvD5.js";import"./Curve-DB9NQ1Dz.js";import"./step-CSlOLLEs.js";import"./useEffectiveDataKey-DxguCrlz.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
