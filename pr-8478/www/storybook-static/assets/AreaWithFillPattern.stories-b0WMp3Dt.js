import{R as t}from"./iframe-Cj0Sfzfp.js";import{R as p}from"./zIndexSlice-L2Gg6a5O.js";import{C as m}from"./ComposedChart-CYNr76_A.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-BDbTuDxB.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dd-m7H8d.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DeRJgS-U.js";import"./index-Bw2IwkXu.js";import"./index-DZpI-JJO.js";import"./RechartsWrapper-BdnjrGGe.js";import"./axisSelectors-BQpPxuA3.js";import"./polarAxisSelectors-_aKU8efK.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CnBcGPCa.js";import"./index-BZnE1LoA.js";import"./index-QDSrjLxO.js";import"./renderedTicksSlice-CGtENkhG.js";import"./index-CMKtQPcB.js";import"./fillDefinitions-CPBMySYV.js";import"./CartesianChart-DAV367Ig.js";import"./chartDataContext-zQffChOY.js";import"./CategoricalChart-2FJKxXry.js";import"./getRadiusAndStrokeWidthFromDot-D-eKGj3x.js";import"./Layer--iYCqVGs.js";import"./dataEntryStyles-BBKKcPlg.js";import"./Label-CYK0pNTO.js";import"./Text-Dmti1nfk.js";import"./ZIndexLayer-C5ZqiGx0.js";import"./ActivePoints-BwbmO3RC.js";import"./Dot-CVZYOwfS.js";import"./types-BTOK3bfD.js";import"./activeStyles-BLANvGGQ.js";import"./useAnimationId-D_FMIVt6.js";import"./Symbols-DcNMTVeT.js";import"./symbol-BVF0I8-X.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CATKpuH1.js";import"./ActiveShapeUtils-BUTMKzIr.js";import"./Curve-BeKLDF0k.js";import"./step-DIQVUG3R.js";import"./useZoomAwareAnimation-BQ_9y47O.js";import"./useEffectiveDataKey-DS4tUgTy.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
