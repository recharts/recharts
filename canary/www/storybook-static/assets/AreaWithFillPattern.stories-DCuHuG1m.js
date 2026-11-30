import{R as t}from"./iframe-DPZ7261C.js";import{R as p}from"./zIndexSlice-ClFFxSep.js";import{C as m}from"./ComposedChart-DuBLGpjy.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-I4WS2_Vn.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BOEiL9p7.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm--FsaCbQU.js";import"./index-CT0T4gGu.js";import"./index-BCqedBB7.js";import"./RechartsWrapper-IMUyoUwK.js";import"./axisSelectors-BQFU3JT-.js";import"./polarAxisSelectors-Cqh-s8Iu.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-WUUfLezB.js";import"./index-GE5QqDRN.js";import"./index-BisMcsd8.js";import"./renderedTicksSlice-D5JQ6VCZ.js";import"./index-CmBUTU9N.js";import"./fillDefinitions-Dd2L0aeX.js";import"./CartesianChart-Bi0rwh2F.js";import"./chartDataContext-DDwGmNwY.js";import"./CategoricalChart-B9BbZpj4.js";import"./getRadiusAndStrokeWidthFromDot-w9Tv3oRj.js";import"./Layer-CXWtDzVy.js";import"./dataEntryStyles-Cgw3cHkN.js";import"./Label-BatKWQrk.js";import"./Text-Btx8V-bM.js";import"./ZIndexLayer-zor8vGua.js";import"./ActivePoints-COg1rymg.js";import"./Dot-DrclzESb.js";import"./types-D3v6C0vl.js";import"./activeStyles-Cn-22yhV.js";import"./useAnimationId-CQOQthIh.js";import"./Symbols-MDDijgHC.js";import"./symbol-D2mk9cTO.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DQWw8R5Y.js";import"./ActiveShapeUtils-BfwQrST3.js";import"./Curve-B1-h177o.js";import"./step-jECMUAh0.js";import"./useEffectiveDataKey-BDd8J9w0.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
