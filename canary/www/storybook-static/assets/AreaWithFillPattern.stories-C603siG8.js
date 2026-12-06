import{R as t}from"./iframe-BwQOarCv.js";import{R as p}from"./zIndexSlice-Dw5N3AN7.js";import{C as m}from"./ComposedChart-BAROonzf.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-Cg6Jse6u.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bx5dLy4a.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Bz3WqsIG.js";import"./index-DZX0PkU2.js";import"./index-CUmGdJzJ.js";import"./RechartsWrapper-ZKGx2Be-.js";import"./axisSelectors-B1g_DgmO.js";import"./polarAxisSelectors-8PpXjLl6.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DkR5cJLM.js";import"./index-CiXu6xax.js";import"./index-D2DVivOI.js";import"./renderedTicksSlice-BTCWNy8m.js";import"./index-Dd2SPGDS.js";import"./fillDefinitions-CCfZQ-Oi.js";import"./CartesianChart-B2nouMak.js";import"./chartDataContext-BQ8bDq42.js";import"./CategoricalChart-BcKoAFGB.js";import"./getRadiusAndStrokeWidthFromDot-CfEuORWj.js";import"./Layer-Bfpsqvb2.js";import"./dataEntryStyles-BjsaDCbp.js";import"./Label-BgdCedIs.js";import"./Text-DlYv3p5K.js";import"./ZIndexLayer-jiKm3yDu.js";import"./ActivePoints-BYZyCHCH.js";import"./Dot-zd0Jd3Ei.js";import"./types-B8wmtQCx.js";import"./activeStyles-BHTDgQf2.js";import"./useAnimationId-AEwmDJvP.js";import"./Symbols-BOmJ2-in.js";import"./symbol-D7yRlBom.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CI9CO3TK.js";import"./ActiveShapeUtils-nFRmjEdz.js";import"./Curve-Bs7t380Q.js";import"./step-B8gwyJaf.js";import"./useZoomAwareAnimation-DLvt9NOd.js";import"./useEffectiveDataKey-D-0QygB5.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
