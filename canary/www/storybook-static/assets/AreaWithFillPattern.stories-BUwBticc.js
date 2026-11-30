import{R as t}from"./iframe-CMoD9lim.js";import{R as p}from"./zIndexSlice-CG49Pjdz.js";import{C as m}from"./ComposedChart-BqXmuVXf.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-CusymxuO.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-yfYxX40z.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-D7K7OKLs.js";import"./index-ff2Z7khU.js";import"./index-BOuJlj_C.js";import"./RechartsWrapper-BlHWXmTO.js";import"./axisSelectors-BqK4FS8e.js";import"./polarAxisSelectors-B_exPFge.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BqW53hk1.js";import"./index-BySAyKyj.js";import"./index-BtZP3qJx.js";import"./renderedTicksSlice-uLqqubYp.js";import"./index-DK32M0Q9.js";import"./fillDefinitions-Bb_xbQv8.js";import"./CartesianChart-D91Tj77U.js";import"./chartDataContext-B7jhRwFH.js";import"./CategoricalChart-GHPHekc5.js";import"./getRadiusAndStrokeWidthFromDot-DEdkGojA.js";import"./Layer-CBqor8LB.js";import"./dataEntryStyles-DGLxxQeu.js";import"./Label-DbUMlf8U.js";import"./Text-BUh1Y8o7.js";import"./ZIndexLayer-B0AaZENQ.js";import"./ActivePoints-CssmXpiX.js";import"./Dot-CUWN0i-F.js";import"./types-CoUzEILh.js";import"./activeStyles-Bp5aHhVG.js";import"./useAnimationId-4IQWKMnC.js";import"./Symbols-B3tfcZWg.js";import"./symbol-1Y5mqw-P.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DxRePB76.js";import"./ActiveShapeUtils-BY6VCKnK.js";import"./Curve-Cm-turVQ.js";import"./step-BQtMLCy4.js";import"./useEffectiveDataKey-B7WkYjY5.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
