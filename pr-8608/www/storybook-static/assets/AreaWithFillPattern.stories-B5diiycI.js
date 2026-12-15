import{R as t}from"./iframe-COvHCc2O.js";import{R as p}from"./zIndexSlice-CGwjEtv_.js";import{C as m}from"./ComposedChart-Ci-e5xQ6.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-PGLRZx_S.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C11nWdAW.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Ci3mg4j7.js";import"./index-Le_vEhfW.js";import"./index-C9ctbiCR.js";import"./RechartsWrapper-CkxRprPD.js";import"./axisSelectors-DHSFPy4x.js";import"./polarAxisSelectors-CDUO1IaN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BAl1ieAH.js";import"./index-CgHmQgLz.js";import"./renderedTicksSlice-BrXRBt02.js";import"./index-C11kW9z5.js";import"./fillDefinitions-DerFioMM.js";import"./CartesianChart-DfyTwsjJ.js";import"./chartDataContext-BxtHrCAN.js";import"./CategoricalChart-BQSpzubN.js";import"./getRadiusAndStrokeWidthFromDot-5qd4JOEa.js";import"./Layer-BhF1jnMq.js";import"./dataEntryStyles-Cc_I-tb-.js";import"./Label-CeNdlwLb.js";import"./Text-gQ-ASo_x.js";import"./ZIndexLayer-Cm56qJDy.js";import"./ActivePoints-B54iT7zp.js";import"./Dot-DxEuLtTu.js";import"./types-DTpymSEM.js";import"./activeStyles-Su-J3YcR.js";import"./useAnimationId-B4BJ9g9K.js";import"./Symbols-B6-cm_g-.js";import"./symbol-BK5Ivqau.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-B7hLF6LH.js";import"./ActiveShapeUtils-RDbIeMvZ.js";import"./Curve-BUxHy5Qu.js";import"./step-nA2mZAE0.js";import"./useEffectiveDataKey-Cvqt_JPz.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
