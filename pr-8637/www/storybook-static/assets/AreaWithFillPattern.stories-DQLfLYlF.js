import{R as t}from"./iframe-C_ZUne4V.js";import{R as p}from"./zIndexSlice-ByAxs1Yb.js";import{C as m}from"./ComposedChart-CEuTKruJ.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-CLhdf3Gq.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BRFHphrT.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DVtzO5Sm.js";import"./index-a0zwYhLC.js";import"./index--p-T6IM2.js";import"./RechartsWrapper-C7Q7BuWb.js";import"./axisSelectors-CNgyiH1g.js";import"./polarAxisSelectors-BRku_jks.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CocGB4Zy.js";import"./index-COJ8zEZY.js";import"./renderedTicksSlice-BHG_3LuD.js";import"./index-CDhpWuVq.js";import"./fillDefinitions-qnoIK05q.js";import"./CartesianChart-D8Cu5wcr.js";import"./chartDataContext-BP29Nc8l.js";import"./CategoricalChart-XpZF_hg5.js";import"./getMaxDotSize-l27KwiuR.js";import"./dataEntryStyles-JN573F-v.js";import"./Label-DABxAoYM.js";import"./Text-DGJQ_Huo.js";import"./ZIndexLayer-BB9Eb-qs.js";import"./Layer-qUe5c4Pw.js";import"./ActivePoints-BdKpsxMs.js";import"./Dot-BQPzYhWr.js";import"./types-C8emQewL.js";import"./Symbols-CtgLBLpj.js";import"./symbol-8THK6fzq.js";import"./path-BBMZd4YL.js";import"./activeStyles-9gEEK7mz.js";import"./useAnimationId-8B_SvI0K.js";import"./SetGraphicalItem-DMQfeoRH.js";import"./ActiveShapeUtils-C6Hg8XVC.js";import"./Curve-GXhok_Ac.js";import"./step-D16a3x70.js";import"./useEffectiveDataKey-BAw5iZDT.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
