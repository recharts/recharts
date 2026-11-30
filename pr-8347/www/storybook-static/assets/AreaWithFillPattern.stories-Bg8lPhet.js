import{R as t}from"./iframe-DCEFe9RD.js";import{R as p}from"./zIndexSlice-BTJnuKlh.js";import{C as m}from"./ComposedChart-CKh0S26y.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-DTjSFHqE.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BCJCHL4U.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-C2CGH8IU.js";import"./index-C1wvelz1.js";import"./index-aLo4InKV.js";import"./RechartsWrapper-Bx6m789_.js";import"./axisSelectors-ASFTPRoA.js";import"./polarAxisSelectors-B1VmFZi2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-C46jlwvg.js";import"./index-Mq8agWn6.js";import"./index-CoBLRkhD.js";import"./renderedTicksSlice-D91fE4R5.js";import"./index-CqeH6OiF.js";import"./fillDefinitions-DLGVR6nu.js";import"./CartesianChart-D9GKGATX.js";import"./chartDataContext-DAWe3a3F.js";import"./CategoricalChart-JPwozMpJ.js";import"./getRadiusAndStrokeWidthFromDot-Ca6Od5P0.js";import"./Layer-B8xs5iP8.js";import"./dataEntryStyles-lOL7NVkJ.js";import"./Label-2yaQ3wf-.js";import"./Text-JRGh9dBB.js";import"./ZIndexLayer-h_LpJE1w.js";import"./ActivePoints-Dgmg1MDI.js";import"./Dot-BOjD-lCu.js";import"./types-B_wT6B8A.js";import"./activeStyles-DBmZ4PcW.js";import"./useAnimationId-CIU2VcQU.js";import"./Symbols-oKkoNcZl.js";import"./symbol-lgpNUWhc.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-9--k9baN.js";import"./ActiveShapeUtils-DZCKH5FD.js";import"./Curve-DqruI23d.js";import"./step--DuUXDhh.js";import"./useEffectiveDataKey-B-c66m59.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
