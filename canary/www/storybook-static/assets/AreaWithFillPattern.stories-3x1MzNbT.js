import{R as t}from"./iframe-CU5nsyqM.js";import{R as p}from"./zIndexSlice-DVnMkz-c.js";import{C as m}from"./ComposedChart-DBDb3jMw.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-3SSsTH4y.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DSKtdfZB.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CC_1QuUM.js";import"./index-DBxfR7aX.js";import"./index-CwCmMSmn.js";import"./RechartsWrapper-DW5rarFW.js";import"./axisSelectors-Ce6G_bZq.js";import"./viewport-CDyasren.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-O4O7-udP.js";import"./index-CoZKBeqo.js";import"./renderedTicksSlice-iWwIX_ZR.js";import"./index-Co59G4Mz.js";import"./fillDefinitions-DCFtuGHY.js";import"./CartesianChart-COTjKIJd.js";import"./chartDataContext-DaNwEthG.js";import"./CategoricalChart-mB9sbr8L.js";import"./once-Cymp7K-m.js";import"./Layer-B9yQtoEO.js";import"./dataEntryStyles-6XMucK_8.js";import"./Label-YoWZdKlv.js";import"./Text-BcgdaiiD.js";import"./ZIndexLayer-C0Wj8kPR.js";import"./ActivePoints-j_37YkCT.js";import"./Dot-BJllcpYa.js";import"./types-DJiHeotk.js";import"./Symbols-DOdnxXoj.js";import"./symbol-Dah_HMsn.js";import"./path-BBMZd4YL.js";import"./activeStyles-CyQs7ON-.js";import"./useAnimationId-0eMnfK1g.js";import"./SetGraphicalItem-hQrY0laX.js";import"./useIsDotOffScreen-C4wR22ui.js";import"./zoomAnimationRegistry-CuWmjr8j.js";import"./ActiveShapeUtils-CMMb8lQa.js";import"./Curve-PTht170f.js";import"./step-SZLjtZFH.js";import"./useEffectiveDataKey-wmMDT1ox.js";const rt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},it=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
