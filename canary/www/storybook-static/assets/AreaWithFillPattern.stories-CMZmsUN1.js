import{R as t}from"./iframe-Csn-K9_6.js";import{R as p}from"./zIndexSlice-DJvDNEjw.js";import{C as m}from"./ComposedChart-C6vewwcV.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-BMwdgegb.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dae3VA7E.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Bja46RsQ.js";import"./index-7fTf_6iC.js";import"./index-B83TkoGo.js";import"./RechartsWrapper-zIvkgIn-.js";import"./axisSelectors-CtVsR7p-.js";import"./viewport-Y7aZOmMz.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-9s0k_gSh.js";import"./index-9sB9T97Q.js";import"./renderedTicksSlice-z11cHlNs.js";import"./index-AjbDnUg_.js";import"./fillDefinitions-BWJbz9ua.js";import"./CartesianChart-DuRrafbW.js";import"./chartDataContext-zvFvQj3l.js";import"./CategoricalChart-CRbeDGOm.js";import"./once-Cymp7K-m.js";import"./Layer-j6zdgyMk.js";import"./dataEntryStyles-C6G9NFG6.js";import"./Label-D7Zeoa44.js";import"./Text-COkWlUoF.js";import"./ZIndexLayer-81pA5aqX.js";import"./ActivePoints-BWAXs8J7.js";import"./Dot-DEugqNQ1.js";import"./types-6T21v-O7.js";import"./Symbols-CXL1UBa2.js";import"./symbol-3jeWlR2z.js";import"./path-BBMZd4YL.js";import"./activeStyles-BYyenTz7.js";import"./useAnimationId-DDslpo8V.js";import"./SetGraphicalItem-Dccv_BKq.js";import"./useIsDotOffScreen-DEacV7xJ.js";import"./zoomAnimationRegistry-CQ5Ocw8x.js";import"./ActiveShapeUtils-D7IrUEXg.js";import"./Curve-n0GeO2bB.js";import"./step-CMKZE1Z9.js";import"./useEffectiveDataKey-U-2-XE7f.js";const rt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},it=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
