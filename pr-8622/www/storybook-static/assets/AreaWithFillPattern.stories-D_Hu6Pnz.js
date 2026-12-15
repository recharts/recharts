import{R as t}from"./iframe-DX1C031P.js";import{R as p}from"./zIndexSlice-ClgxFEjK.js";import{C as m}from"./ComposedChart-CHoQxLTv.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-DXYrdAzv.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Do2sCwWs.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C6eERoWM.js";import"./index-CEKXG0_t.js";import"./index-eMfV3nUA.js";import"./RechartsWrapper-BUMEj2zl.js";import"./axisSelectors-CEI7oiQA.js";import"./polarAxisSelectors-DlE1RMO-.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-3l5KI9z8.js";import"./index-74kwM8Uf.js";import"./renderedTicksSlice-DmjfKYNA.js";import"./index-D2aMILWy.js";import"./fillDefinitions-BJIVAvqa.js";import"./CartesianChart-DLJKxMgv.js";import"./chartDataContext-DeBPoQjo.js";import"./CategoricalChart-DKvmrdoN.js";import"./getRadiusAndStrokeWidthFromDot-D0LAEcsi.js";import"./Layer-DyYN9Jbv.js";import"./dataEntryStyles-BDo1UwOH.js";import"./Label-D5jcQE2Y.js";import"./Text-Dhkt1ePX.js";import"./ZIndexLayer-Gqzmj7X0.js";import"./ActivePoints-CaWuJbIJ.js";import"./Dot-SQ5C3fcx.js";import"./types-CoAU7pAj.js";import"./activeStyles-Cmjd_HAr.js";import"./useAnimationId-QzzsaYWI.js";import"./Symbols-CVz-ojDl.js";import"./symbol-BB_di9zJ.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-vc6bJ_l3.js";import"./ActiveShapeUtils-D-IGAWqu.js";import"./Curve-CPyclN1-.js";import"./step-BKIP4o3w.js";import"./useEffectiveDataKey-D4Uk7g0U.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
