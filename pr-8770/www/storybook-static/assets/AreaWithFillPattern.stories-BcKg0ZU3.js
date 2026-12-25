import{R as t}from"./iframe-E51vbfP9.js";import{R as p}from"./zIndexSlice-SFaT65ei.js";import{C as m}from"./ComposedChart-Clai3bRp.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-DXQLBqew.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DQxkV0sb.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CO9VV7At.js";import"./index-BrPAAOPQ.js";import"./index-DM_APMEu.js";import"./RechartsWrapper-D99ax1dw.js";import"./axisSelectors-yQwLODTD.js";import"./polarAxisSelectors-D6LkvJTn.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-zgrNKHyc.js";import"./index-Cu9yjZyk.js";import"./renderedTicksSlice-D4ahpKKQ.js";import"./index-B2pcP4T0.js";import"./fillDefinitions-CiJR3PP1.js";import"./CartesianChart-TTkFGTNs.js";import"./chartDataContext-C66o1TCB.js";import"./CategoricalChart-DEXy6CGJ.js";import"./once-Cymp7K-m.js";import"./Layer-BCO5JkR1.js";import"./dataEntryStyles-DFDKGMyT.js";import"./Label-BIxT4xW_.js";import"./Text-DpteAe9c.js";import"./ZIndexLayer-sMKCwdrO.js";import"./ActivePoints-B1pay3aX.js";import"./Dot-CDXRgZyq.js";import"./types-yVMC-jHe.js";import"./Symbols-CS__4un9.js";import"./symbol-19PweQod.js";import"./path-BBMZd4YL.js";import"./activeStyles-7gEmYaeG.js";import"./useAnimationId-DRu2elF0.js";import"./SetGraphicalItem-CYf63JyF.js";import"./useIsDotOffScreen-BL-Xd7-Z.js";import"./ActiveShapeUtils-BAydyLRw.js";import"./Curve-BxAsDs1n.js";import"./step-DLKsbFHL.js";import"./useEffectiveDataKey-DwaQ7jR4.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(n=(a=e.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{e as FillPattern,rt as __namedExportsOrder,et as default};
