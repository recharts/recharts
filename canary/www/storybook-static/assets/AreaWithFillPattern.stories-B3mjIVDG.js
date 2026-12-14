import{R as t}from"./iframe-1EwxExYG.js";import{R as p}from"./zIndexSlice-CfzkqTYc.js";import{C as m}from"./ComposedChart-B_0Fa1W0.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-DLzWBTUI.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BOx579pB.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BySMXMQF.js";import"./index-DyQgmsap.js";import"./index-Dw5vzQ6z.js";import"./RechartsWrapper-BS79IF9X.js";import"./axisSelectors-DPmkpgGI.js";import"./polarAxisSelectors-DKlZp7oG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-VXkJxkjw.js";import"./index-DgKx2zG7.js";import"./renderedTicksSlice-BTJxt3TW.js";import"./index-0Xawwcy8.js";import"./fillDefinitions-BCF3ieOA.js";import"./CartesianChart-Cqfi4l_c.js";import"./chartDataContext-Sh0f6IqM.js";import"./CategoricalChart-BRvAT8vI.js";import"./getRadiusAndStrokeWidthFromDot-CEyj8xLD.js";import"./Layer-9ucCtfHL.js";import"./dataEntryStyles-DqyURduo.js";import"./Label-BtYmWQnM.js";import"./Text-Ci-cAyO3.js";import"./ZIndexLayer-DV9YueHF.js";import"./ActivePoints-LF9a9klp.js";import"./Dot-9eF74Pbe.js";import"./types-BMC1dAen.js";import"./activeStyles-Bph5Pxuv.js";import"./useAnimationId-XILBT6Lg.js";import"./Symbols-C5UV3tUC.js";import"./symbol-DHgLlUwe.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-xYY_mKWZ.js";import"./ActiveShapeUtils-zgPHoMVM.js";import"./Curve-BbF6wkwd.js";import"./step-Cdmg9hPe.js";import"./useEffectiveDataKey-DjYU1aKU.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
