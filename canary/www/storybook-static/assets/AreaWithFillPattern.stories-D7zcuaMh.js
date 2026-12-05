import{R as t}from"./iframe-BtJt4our.js";import{R as p}from"./zIndexSlice-CnSe_5jk.js";import{C as m}from"./ComposedChart-Kg0ZXkfh.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-B03inJxq.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-PyxNW1eH.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DEo4jN-X.js";import"./index-DB9ZmJxt.js";import"./index-DMs1urvs.js";import"./RechartsWrapper-D-XzwAxn.js";import"./axisSelectors-BYozEhWd.js";import"./polarAxisSelectors-68NMU0e0.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-C52VdYLs.js";import"./index-CwlQ9Gwi.js";import"./index-DwKh4NHq.js";import"./renderedTicksSlice-DqIhkxIT.js";import"./index-BJFLQaGc.js";import"./fillDefinitions-BBoWknUI.js";import"./CartesianChart-BuwSyikS.js";import"./chartDataContext-DK2bnUX_.js";import"./CategoricalChart-CqJYAys7.js";import"./getRadiusAndStrokeWidthFromDot-DvGCe3c-.js";import"./Layer-BMwMRa-6.js";import"./dataEntryStyles-DURJlRUN.js";import"./Label-C9sw7ilR.js";import"./Text-gx4ATcmq.js";import"./ZIndexLayer-DO17hReO.js";import"./ActivePoints-DiGapYhu.js";import"./Dot-9063gEvp.js";import"./types-BuUAZwO7.js";import"./activeStyles-ZcCoRK7M.js";import"./useAnimationId-CbsIDU41.js";import"./Symbols-ksIsBYuj.js";import"./symbol-Dd-rEJuO.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DVtO0v3B.js";import"./ActiveShapeUtils-BDgL5gJi.js";import"./Curve-CAivigMe.js";import"./step-BLQl1dAk.js";import"./useZoomAwareAnimation-C9GJPFpm.js";import"./useEffectiveDataKey-B_tV3pjU.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
