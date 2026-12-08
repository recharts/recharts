import{R as t}from"./iframe-BCcMQ2ut.js";import{R as p}from"./zIndexSlice-CKP2AXoK.js";import{C as m}from"./ComposedChart-CVCHlkbU.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-BJtrpCic.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-s5EMRamN.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-XvsCHANl.js";import"./index-9hBEY6iv.js";import"./index-DRTutiaT.js";import"./RechartsWrapper-D3D9jvoV.js";import"./axisSelectors-DO8mbJ09.js";import"./polarAxisSelectors-DsIGwpU6.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DBPR8cjJ.js";import"./index-BRHeiuaX.js";import"./index-BnCsjHGj.js";import"./renderedTicksSlice-C3LtPu6t.js";import"./index-C_htcEGH.js";import"./fillDefinitions-DGSfGEXn.js";import"./CartesianChart-iSHm5RHX.js";import"./chartDataContext-D9ShQNMg.js";import"./CategoricalChart-C8PvlCxG.js";import"./getRadiusAndStrokeWidthFromDot-B6RfUOYP.js";import"./Layer-M6kMUG6w.js";import"./dataEntryStyles-DfMS6ADY.js";import"./Label-BvBllC7r.js";import"./Text-BknqEn0V.js";import"./ZIndexLayer-Rtkmg0Yb.js";import"./ActivePoints-CZ3Hx9SF.js";import"./Dot-DS0Jq7c1.js";import"./types-DNmG5TS0.js";import"./activeStyles-DySUV1cl.js";import"./useAnimationId-CKCGrFC0.js";import"./Symbols-BhOxj5Y_.js";import"./symbol-CoO-47gu.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BqtR8YcA.js";import"./ActiveShapeUtils-3KB1XQzG.js";import"./Curve-BTkmkjs0.js";import"./step-C6lGbn7f.js";import"./useZoomAwareAnimation-W4jMN9uI.js";import"./useEffectiveDataKey-CeHVfck6.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
