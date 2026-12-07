import{R as t}from"./iframe-DZfJTIw5.js";import{R as p}from"./zIndexSlice-D367QOeS.js";import{C as m}from"./ComposedChart-YYHLZ9W5.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-CuVJkWjt.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-VdIrAHVm.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DtDLN2J2.js";import"./index-C-BlHFhq.js";import"./index-Djj6N2wC.js";import"./RechartsWrapper-BEpzi2wv.js";import"./axisSelectors-DQQ2XRDG.js";import"./polarAxisSelectors-9RuZC31O.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bsd-0iIx.js";import"./index-BN7SKSKb.js";import"./index-CtNa1L9u.js";import"./renderedTicksSlice-BxobEBa_.js";import"./index-Cuoh9Zc5.js";import"./fillDefinitions-DZb5YOkT.js";import"./CartesianChart-zD24zNja.js";import"./chartDataContext-Bix_x1zR.js";import"./CategoricalChart-BCTl5kZt.js";import"./getRadiusAndStrokeWidthFromDot-Bcj9647d.js";import"./Layer-B8c99vFy.js";import"./dataEntryStyles-C9umQAxh.js";import"./Label-QsOIE7RM.js";import"./Text-BQ0n2fZH.js";import"./ZIndexLayer-DUU0vSL6.js";import"./ActivePoints-CPSiLayl.js";import"./Dot-B7pOq736.js";import"./types-Df2-yJs-.js";import"./activeStyles-DXo_cwT8.js";import"./useAnimationId-CnkN0GWo.js";import"./Symbols-DgtzncYt.js";import"./symbol-DCpgrEzt.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-N1IQmC9t.js";import"./ActiveShapeUtils-CCxREJgy.js";import"./Curve-Cvm_Dosf.js";import"./step-nHfyiVnw.js";import"./useZoomAwareAnimation-BiA7zD04.js";import"./useEffectiveDataKey-LrghfKU9.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
