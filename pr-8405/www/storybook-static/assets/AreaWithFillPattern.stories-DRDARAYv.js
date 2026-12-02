import{R as t}from"./iframe-B5gDZdJ6.js";import{R as p}from"./zIndexSlice-De0UEb4i.js";import{C as m}from"./ComposedChart-BnIIfWcD.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-BrYZl9kf.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-JGlHDO4Q.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BUdo2QxC.js";import"./index-Cvl1rCzQ.js";import"./index-_KTIbN_h.js";import"./RechartsWrapper-DmRWmWa4.js";import"./axisSelectors-PqraCkCz.js";import"./polarAxisSelectors-DwR4aeS8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CusdIQBF.js";import"./index-DxdHSYSM.js";import"./index-Bdfz6LW7.js";import"./renderedTicksSlice-ytPcz_9b.js";import"./index-B4BILKb8.js";import"./fillDefinitions-Bwl4qz_p.js";import"./CartesianChart-JbdPMehB.js";import"./chartDataContext-P8X1kP1S.js";import"./CategoricalChart-DPybnxpq.js";import"./getRadiusAndStrokeWidthFromDot-DFWe4ywb.js";import"./Layer-BmyQDs10.js";import"./dataEntryStyles-BBiDz2Wp.js";import"./Label-CvS1scfC.js";import"./Text-CHmMZPD5.js";import"./ZIndexLayer-D4cNCNlC.js";import"./ActivePoints-NcEWc2IP.js";import"./Dot-xBXxGPnU.js";import"./types-CoQ-r3jI.js";import"./activeStyles-BJXYNeHf.js";import"./useAnimationId-Bo8K4May.js";import"./Symbols-CD7OAcdg.js";import"./symbol-CNmvlEba.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DvG7pfje.js";import"./ActiveShapeUtils-xEZaao2I.js";import"./Curve-pR5eYFex.js";import"./step-FJqD-u-p.js";import"./useZoomAwareAnimation-D9CWBFDf.js";import"./useEffectiveDataKey-NCvVgOOs.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
