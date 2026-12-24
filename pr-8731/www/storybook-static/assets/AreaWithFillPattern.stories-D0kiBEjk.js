import{R as t}from"./iframe-Dg6jDXan.js";import{R as p}from"./zIndexSlice-Dchy3LlO.js";import{C as m}from"./ComposedChart-5edGhAdA.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-D-gbreeD.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DiBhyvLh.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DKp3XMt9.js";import"./index-DZWARcSp.js";import"./index-OLu_TeLb.js";import"./RechartsWrapper-DBcuN6nl.js";import"./axisSelectors-BoTG70FL.js";import"./polarAxisSelectors-DMTMVoww.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CAlrI6WW.js";import"./index-CD-pxFnu.js";import"./renderedTicksSlice-u332FGgp.js";import"./index-Dl_II9Pm.js";import"./fillDefinitions-CH4CeHni.js";import"./CartesianChart-CYefhguQ.js";import"./chartDataContext-aa6uI1_V.js";import"./CategoricalChart-yCReE4hO.js";import"./useIsDotOffScreen-BjhDGMx0.js";import"./dataEntryStyles-CBGrhyqd.js";import"./Label-B4XoEwHh.js";import"./Text-X9fIhw2k.js";import"./ZIndexLayer-Cpxiyw6s.js";import"./Layer-DkD5RcYD.js";import"./ActivePoints-CzfwFvyo.js";import"./Dot-D0nneInK.js";import"./types-DTtZ5WE9.js";import"./Symbols-CiBlb15K.js";import"./symbol-DWtr7AzD.js";import"./path-BBMZd4YL.js";import"./activeStyles-Dh_ghKCD.js";import"./useAnimationId-Bu5tOqxC.js";import"./SetGraphicalItem-DcUchZJp.js";import"./ActiveShapeUtils-GRDhgbrG.js";import"./Curve-Duya9hoE.js";import"./step-0wkHnQ4d.js";import"./useEffectiveDataKey-Gh39NDoc.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
