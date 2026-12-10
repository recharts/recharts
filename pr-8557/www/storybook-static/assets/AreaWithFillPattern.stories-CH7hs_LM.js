import{R as t}from"./iframe-BolOLLeG.js";import{R as p}from"./zIndexSlice-QOs94_CR.js";import{C as m}from"./ComposedChart-FAoEqWoK.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-D2SFppIt.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DmzY2Ux5.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DeOB0Bvk.js";import"./index-CcqPOhkV.js";import"./index-Dn8uRLEU.js";import"./RechartsWrapper-DZzXQygx.js";import"./axisSelectors-DaG8gU40.js";import"./polarAxisSelectors-BFO7qubN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-hBAnySH5.js";import"./index-BxOR-aQN.js";import"./renderedTicksSlice-DboKefxg.js";import"./index-DIlzQS6S.js";import"./fillDefinitions-Xt5hZ9Rp.js";import"./CartesianChart-Cm4hG8e7.js";import"./chartDataContext-DJN6YwXn.js";import"./CategoricalChart-DkvidNqd.js";import"./getRadiusAndStrokeWidthFromDot-Cs82gnTe.js";import"./Layer-D3qv75IC.js";import"./dataEntryStyles-C_WOYYQY.js";import"./Label-DWG1xa-I.js";import"./Text-BLE6izu3.js";import"./ZIndexLayer-Ciq5irxS.js";import"./ActivePoints-D7UyjOyk.js";import"./Dot-DYUb1JwM.js";import"./types-CoWrQwE8.js";import"./activeStyles-DIwzImz2.js";import"./useAnimationId-hohNbZxP.js";import"./Symbols-BNforFvn.js";import"./symbol-B3C74wkj.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CPypnAa3.js";import"./ActiveShapeUtils-DfHfBvD5.js";import"./Curve-DB9NQ1Dz.js";import"./step-CSlOLLEs.js";import"./useEffectiveDataKey-DxguCrlz.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <ComposedChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={coordinateWithValueData}>
          <defs>
            <pattern id="left" width="12" height="4" patternUnits="userSpaceOnUse">
              <rect width="4" height="4" fill="#8884d8" />
            </pattern>
            <pattern id="right" width="8" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="4" height="4" fill="#82ca9d" />
            </pattern>
          </defs>
          <Area type="monotone" dataKey="x" stroke="#8884d8" fillOpacity={1} fill="url(#left)" />
          <Area type="monotone" dataKey="y" stroke="#82ca9d" fillOpacity={1} fill="url(#right)" />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(n=(a=e.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{e as FillPattern,et as __namedExportsOrder,tt as default};
