import{R as t}from"./iframe-OjOHNDdg.js";import{R as p}from"./zIndexSlice-Dfxo36Wg.js";import{C as m}from"./ComposedChart-DmU7CYvM.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-BDf2HAbz.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-84XZ6GW1.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DDZTPaYE.js";import"./index-C5p6eujf.js";import"./index-CoIEx2NH.js";import"./RechartsWrapper-CLalLxnl.js";import"./axisSelectors-DKTJkEvF.js";import"./polarAxisSelectors-DmTRxYoY.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BYvDOzHo.js";import"./index-D5NzgEnj.js";import"./index-DfvG2a3C.js";import"./renderedTicksSlice-CtaBfb6T.js";import"./index-Btalq1Y7.js";import"./fillDefinitions-BBQoItyl.js";import"./CartesianChart-CeCaCIDm.js";import"./chartDataContext-sBe6e4AX.js";import"./CategoricalChart-dao3ZN3z.js";import"./getRadiusAndStrokeWidthFromDot-BYGFhxTA.js";import"./Layer-B41CiNVH.js";import"./dataEntryStyles-Dlqv29lt.js";import"./Label-C_FM9OHe.js";import"./Text-CnglbL_E.js";import"./ZIndexLayer-CMxm8wfW.js";import"./ActivePoints-BKiBGMUC.js";import"./Dot-ICxoRqLn.js";import"./types-Bw6lI5Fv.js";import"./activeStyles-D2KQofY9.js";import"./useAnimationId-DoxnEJQD.js";import"./Symbols-Bf8XSI4o.js";import"./symbol-CIRyXCIe.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-5otbSzz5.js";import"./ActiveShapeUtils-Dih5sKGT.js";import"./Curve-BCHXKs6D.js";import"./step-CNco5hHl.js";import"./useZoomAwareAnimation-DX7wPLiR.js";import"./useEffectiveDataKey-U0ycUmLc.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
