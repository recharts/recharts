import{R as t}from"./iframe-25SgtaQ2.js";import{R as p}from"./zIndexSlice-C7M5reVY.js";import{C as m}from"./ComposedChart-BQtw_qhC.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-082hLDJl.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-UBoi2Sg8.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C45XkcTN.js";import"./index-B-EcK09u.js";import"./index-C1HO_YY8.js";import"./RechartsWrapper-Dbo5sz8r.js";import"./axisSelectors-B8qBnDiG.js";import"./polarAxisSelectors-Csc4DKL_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-j5TH2vaA.js";import"./index-Cd1QIUbL.js";import"./renderedTicksSlice-DMAbPBe3.js";import"./index-kXpQY95D.js";import"./fillDefinitions-PFf30y5w.js";import"./CartesianChart-w3QAO7oW.js";import"./chartDataContext-B1nrqHdl.js";import"./CategoricalChart-DxOYunwh.js";import"./getRadiusAndStrokeWidthFromDot-WgIkWlxQ.js";import"./Layer-CiCD1wu9.js";import"./dataEntryStyles-CzLMzSWp.js";import"./Label-Cm87CCdn.js";import"./Text-Cgcw9N4w.js";import"./ZIndexLayer-BSlcqeak.js";import"./ActivePoints-roKruvn3.js";import"./Dot-jpDm161s.js";import"./types-DysfE8QQ.js";import"./activeStyles-Dh1XJVdb.js";import"./useAnimationId-BGhdQ1FH.js";import"./Symbols-D3qEqDrP.js";import"./symbol-C12ysa3o.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-7hn-H4aM.js";import"./ActiveShapeUtils-D6QA4XHr.js";import"./Curve-CG5AexMU.js";import"./step-CKqQwnZo.js";import"./useEffectiveDataKey-BAHiNkwc.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
