import{R as t}from"./iframe-BqLR4U_p.js";import{R as p}from"./zIndexSlice-C4CTaLXg.js";import{C as m}from"./ComposedChart-BkzFgYt7.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-DQSXbnls.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BFJX902I.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Bq63FkI7.js";import"./index-B26JWaXE.js";import"./index-UUzx3xSb.js";import"./RechartsWrapper-CaeK40gh.js";import"./axisSelectors-k-N9Zcph.js";import"./polarAxisSelectors-B9o8N87k.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CIsSf-Hu.js";import"./index-BC075J-c.js";import"./renderedTicksSlice-BLkPvmB6.js";import"./index-5ip78uHL.js";import"./fillDefinitions-Dq1jfu72.js";import"./CartesianChart-wpXhVics.js";import"./chartDataContext-BqprnO6W.js";import"./CategoricalChart-BwHwH-9l.js";import"./getMaxDotSize-BWDe5XWM.js";import"./dataEntryStyles-DljlOK2K.js";import"./Label-CKacyjmh.js";import"./Text-Cm8AZvF6.js";import"./ZIndexLayer-9HLtqZsX.js";import"./Layer-CfAtA66u.js";import"./ActivePoints-D4n48oi4.js";import"./Dot-Cb9MxhQY.js";import"./types-BraAduyh.js";import"./Symbols-CUefs_kn.js";import"./symbol-BBYjcViH.js";import"./path-BBMZd4YL.js";import"./activeStyles-BFsiLvkc.js";import"./useAnimationId-Ck64vs8A.js";import"./SetGraphicalItem-DAww3anf.js";import"./ActiveShapeUtils-CKsqTuC1.js";import"./Curve-DfIbKj0Y.js";import"./step-owbv-bTR.js";import"./useEffectiveDataKey-CYvuGQTM.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
