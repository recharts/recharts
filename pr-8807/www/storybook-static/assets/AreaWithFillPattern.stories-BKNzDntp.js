import{R as t}from"./iframe-W7Q1ZYjc.js";import{R as p}from"./zIndexSlice-BPKllCDM.js";import{C as m}from"./ComposedChart-Ddx4e6xj.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-WAuK5U_4.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DpD7DWIQ.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CXC9j9cf.js";import"./index-DmcpjPkE.js";import"./index-BQ_1GRMT.js";import"./RechartsWrapper-BTffVlQR.js";import"./axisSelectors-C9ssCWuX.js";import"./polarAxisSelectors-_HKpLUVq.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-B1N6fq36.js";import"./index-B_Mi1lMf.js";import"./renderedTicksSlice-D1PNXWtt.js";import"./index-TdOVFMM3.js";import"./fillDefinitions-CUtL_5tI.js";import"./CartesianChart-DHaVVeAF.js";import"./chartDataContext-D7TS-6sn.js";import"./CategoricalChart-SAZPNFzC.js";import"./once-Cymp7K-m.js";import"./Layer-B2133daG.js";import"./dataEntryStyles-BDKk4g2j.js";import"./Label-BbUGnVZB.js";import"./Text-CoZd8uzj.js";import"./ZIndexLayer-D-wCqNeV.js";import"./ActivePoints-ita5miH4.js";import"./Dot-DUIgJOjL.js";import"./types-Cs8LM5L_.js";import"./Symbols-BMdDI-xO.js";import"./symbol-CxRQIs1a.js";import"./path-BBMZd4YL.js";import"./activeStyles-BK4Z36F5.js";import"./useAnimationId-PRrp8teP.js";import"./SetGraphicalItem-unPl77Y9.js";import"./useIsDotOffScreen-Dekx5Ray.js";import"./zoomAnimationRegistry-CRMXcc0P.js";import"./ActiveShapeUtils-B75YPzyE.js";import"./Curve-D57RRIEp.js";import"./step-DJUzpM-l.js";import"./useEffectiveDataKey-2ya0bDQr.js";const rt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},it=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
