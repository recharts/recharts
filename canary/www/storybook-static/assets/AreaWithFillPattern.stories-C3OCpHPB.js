import{R as t}from"./iframe-BVdCKZku.js";import{R as p}from"./zIndexSlice-CO_nUGIK.js";import{C as m}from"./ComposedChart-Br3ZJgm_.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-AOIKAOoP.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DfkkG09j.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Bb6Ef8LR.js";import"./index-DYdmZDxk.js";import"./index-yKtNWIn0.js";import"./RechartsWrapper-BUovC0-P.js";import"./axisSelectors-Z4cUWYO0.js";import"./polarAxisSelectors-BUFR-vLK.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DqgpFQsL.js";import"./index-Crdy0MWb.js";import"./index-DKIp_5IQ.js";import"./renderedTicksSlice-DiBQlYUc.js";import"./index-D_uLUPvZ.js";import"./fillDefinitions-Dx6wMrnC.js";import"./CartesianChart-DmCkMRy0.js";import"./chartDataContext-Bd8LXhAI.js";import"./CategoricalChart-BESKUr_9.js";import"./getRadiusAndStrokeWidthFromDot-B8gow6a8.js";import"./Layer-DHDG8iMv.js";import"./dataEntryStyles-CSLewjLV.js";import"./Label-8YutG7Ne.js";import"./Text-BiT9ta0t.js";import"./ZIndexLayer-BZxW5GlQ.js";import"./ActivePoints-D4HYifTh.js";import"./Dot-CPVm8YRx.js";import"./types-DuXLGCKG.js";import"./activeStyles-BRIpv1V1.js";import"./useAnimationId-BpQP448V.js";import"./Symbols-B4DK3xWc.js";import"./symbol-DYkFeodC.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BnfWv_oH.js";import"./ActiveShapeUtils-BQSjjBpt.js";import"./Curve-CooBaIS8.js";import"./step-jyEXphYK.js";import"./useZoomAwareAnimation-DF9RBbWp.js";import"./useEffectiveDataKey-CEZsmprs.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
