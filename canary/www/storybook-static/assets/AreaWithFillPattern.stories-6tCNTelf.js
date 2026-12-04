import{R as t}from"./iframe-BOQ4TPPn.js";import{R as p}from"./zIndexSlice-BTa5LeHk.js";import{C as m}from"./ComposedChart-DL54wuyB.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-BrFDNL6b.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DUBwQStk.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BjkwW_iT.js";import"./index-Bzyb_NHg.js";import"./index-BrEPFNzL.js";import"./RechartsWrapper-D-zyLTwy.js";import"./axisSelectors-nnGwhWra.js";import"./polarAxisSelectors-6r38Ws7A.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-WBXXbIn7.js";import"./index-DEeDddOa.js";import"./index-BAyqBD0R.js";import"./renderedTicksSlice-Bz85f47y.js";import"./index-Cc2LeP19.js";import"./fillDefinitions-0CZ5pJHy.js";import"./CartesianChart-B_jRyQVD.js";import"./chartDataContext-DJEvXhDS.js";import"./CategoricalChart-BnjRqHud.js";import"./getRadiusAndStrokeWidthFromDot-4nd-Z2td.js";import"./Layer-JDHvRsHA.js";import"./dataEntryStyles-Bq0CGuel.js";import"./Label-Ck8stOM6.js";import"./Text-G7hz2re4.js";import"./ZIndexLayer-srvUwcH0.js";import"./ActivePoints-k3Jt7pc6.js";import"./Dot-BJc3hKeT.js";import"./types-BLm7htka.js";import"./activeStyles-iQSuByAb.js";import"./useAnimationId-CoUkvj67.js";import"./Symbols-D97IrPCq.js";import"./symbol-IQWT26E8.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BZDS-5ZE.js";import"./ActiveShapeUtils-BxPwYRdg.js";import"./Curve-CYPirR0z.js";import"./step-yhVUcxTD.js";import"./useZoomAwareAnimation-DVEVFpEb.js";import"./useEffectiveDataKey-1POVgpGG.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
