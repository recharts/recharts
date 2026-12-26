import{R as t}from"./iframe-DviogMKB.js";import{R as p}from"./zIndexSlice-CIQJZycG.js";import{C as m}from"./ComposedChart-CWJLix_O.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-B0v1PIwE.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BRcSfUcr.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-IfQmV3ys.js";import"./index-B7dkNW4a.js";import"./index-Cng6wJLI.js";import"./RechartsWrapper-CZC8uJbT.js";import"./axisSelectors-DUPglXWe.js";import"./polarAxisSelectors-Crytrz71.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DUNSEfKz.js";import"./index-Du-miC6E.js";import"./renderedTicksSlice-CppX5BDg.js";import"./index-B3AWg-XH.js";import"./fillDefinitions-CviWQqjX.js";import"./CartesianChart-B0OOKbgd.js";import"./chartDataContext-LrpNzvr0.js";import"./CategoricalChart-CIZZj6vw.js";import"./once-Cymp7K-m.js";import"./Layer-Uwi-NTLv.js";import"./dataEntryStyles-Dt_oDx4q.js";import"./Label-FBpnB7C9.js";import"./Text-BEYxoemc.js";import"./ZIndexLayer-DlYBvHZG.js";import"./ActivePoints-BPRR9hb0.js";import"./Dot-BjdQ2oVt.js";import"./types-s-_U5DNB.js";import"./Symbols-DNO41DWz.js";import"./symbol-q5dOZH7Y.js";import"./path-BBMZd4YL.js";import"./activeStyles-C1Vtsj1f.js";import"./useAnimationId-ZCVQOrEA.js";import"./SetGraphicalItem-D-xcRoO3.js";import"./useIsDotOffScreen-I3sCURGg.js";import"./zoomAnimationRegistry-BcCJqMm-.js";import"./ActiveShapeUtils-B4ns1LoB.js";import"./Curve-DOZg8ibW.js";import"./step-IrKvWmt1.js";import"./useEffectiveDataKey-cBmIT6dV.js";const rt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},it=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(n=(a=e.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{e as FillPattern,it as __namedExportsOrder,rt as default};
