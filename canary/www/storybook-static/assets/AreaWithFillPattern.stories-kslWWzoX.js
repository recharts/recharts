import{R as t}from"./iframe-BKbzpc9F.js";import{R as p}from"./zIndexSlice-whSzxLuy.js";import{C as m}from"./ComposedChart-BQdhAsyL.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-CGeVkix_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BhzQLT97.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B63v5tK6.js";import"./index-DZH3ERku.js";import"./index-B4D3SGAq.js";import"./RechartsWrapper-DmdrEyUY.js";import"./axisSelectors-zXyD4Hry.js";import"./polarAxisSelectors-B9XmhM5D.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CKeBO3Zh.js";import"./index-cufGirDL.js";import"./renderedTicksSlice-D7T-ckGs.js";import"./index-DVNcEziL.js";import"./fillDefinitions-DP-IIanh.js";import"./CartesianChart-B6UpJCKi.js";import"./chartDataContext-BfzHPWfm.js";import"./CategoricalChart-CAdKp0SV.js";import"./useIsDotOffScreen-BLTyt6hI.js";import"./dataEntryStyles-_T3_AIMW.js";import"./Label-CwqB9uS2.js";import"./Text-DrxIdZGX.js";import"./ZIndexLayer-DqVfkzfH.js";import"./Layer-LqrRcF8c.js";import"./ActivePoints-Bart4qM-.js";import"./Dot-D7OTV4T4.js";import"./types-CQGbymIq.js";import"./Symbols-DQrXZ8Fe.js";import"./symbol-DTxJ33kn.js";import"./path-BBMZd4YL.js";import"./activeStyles-C6w9r86G.js";import"./useAnimationId-CBalTV-K.js";import"./SetGraphicalItem-D6m8XRnx.js";import"./ActiveShapeUtils-CybG6HPt.js";import"./Curve-Di9sGgU7.js";import"./step-Crp2aZw5.js";import"./useEffectiveDataKey-bGrkve_B.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
