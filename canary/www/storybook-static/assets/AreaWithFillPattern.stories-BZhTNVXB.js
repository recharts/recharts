import{R as t}from"./iframe-CWoGHxf8.js";import{R as p}from"./zIndexSlice-BQX3XsHd.js";import{C as m}from"./ComposedChart-xbwkQjsS.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-DOlaS1LK.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D8kwQDZ0.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DAvHi9Tt.js";import"./index-qq_kMHS9.js";import"./index-ls4pvsPr.js";import"./RechartsWrapper-CeBqwotp.js";import"./axisSelectors-BXC-MjEC.js";import"./polarAxisSelectors-DBTLOwpK.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-4_dKfFtP.js";import"./index-Lu2Mpd1b.js";import"./index-ewOs-ZSe.js";import"./renderedTicksSlice-Dzr_8ptJ.js";import"./index-D93Ue2bV.js";import"./fillDefinitions-CHN_OuMN.js";import"./CartesianChart-CXI-ZOTq.js";import"./chartDataContext-BIx7qMNO.js";import"./CategoricalChart-f5ggZM58.js";import"./getRadiusAndStrokeWidthFromDot-Diqw9KbF.js";import"./Layer-DRjEr_2A.js";import"./dataEntryStyles-Dvcctz1G.js";import"./Label-Cg31yUBV.js";import"./Text-CJoMYxzc.js";import"./ZIndexLayer-ClJp8mwf.js";import"./ActivePoints-DXP4K5gT.js";import"./Dot-I0LW440a.js";import"./types-Cf-rVkLv.js";import"./activeStyles-BmJB1i1X.js";import"./useAnimationId-CdcjNWK2.js";import"./Symbols-CDcTmsbC.js";import"./symbol-BTK5Jv-4.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BarT5RdL.js";import"./ActiveShapeUtils-BqAgBTuq.js";import"./Curve-Bkx2dWkd.js";import"./step-C339qX4z.js";import"./useZoomAwareAnimation-mTujtTql.js";import"./useEffectiveDataKey-BOAKXZKE.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
