import{R as t}from"./iframe-C-T4iXIq.js";import{R as p}from"./zIndexSlice-OeY4egto.js";import{C as m}from"./ComposedChart-DnXc9wan.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-C5bjxIPz.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cegz2Mip.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-C48PnOmm.js";import"./index-Cz7hdPIF.js";import"./index-DeBWm_Jz.js";import"./RechartsWrapper-CXy24G8O.js";import"./axisSelectors-Bzq4z5Ia.js";import"./polarAxisSelectors-CyM-Qa5u.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BvXiNdFa.js";import"./index-3dJl6oyJ.js";import"./index-Cm4OMQnl.js";import"./renderedTicksSlice-BNi4GYX_.js";import"./index-D5x_492X.js";import"./fillDefinitions-CmYwYQB0.js";import"./CartesianChart-CGm55Fdi.js";import"./chartDataContext-c38AbvjC.js";import"./CategoricalChart-DAImXQ5P.js";import"./getRadiusAndStrokeWidthFromDot-Cuy2xAxA.js";import"./Layer-CM56TElF.js";import"./dataEntryStyles-UDWDgneh.js";import"./Label-CRUuRLyQ.js";import"./Text-Dz3u7fH_.js";import"./ZIndexLayer-zOAXT7Uv.js";import"./ActivePoints-BzjVrfz0.js";import"./Dot-RmnDUBlH.js";import"./types-IjEUC93m.js";import"./activeStyles-Db3OfZNe.js";import"./useAnimationId-CNFxS5Q_.js";import"./Symbols-DTimP2h_.js";import"./symbol-CKODqStz.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CSnxZBV5.js";import"./ActiveShapeUtils-fhmi984_.js";import"./Curve-DgR0EfXl.js";import"./step-DtrhuG3-.js";import"./useZoomAwareAnimation-CXbE0FQ8.js";import"./useEffectiveDataKey-B3vIXMnQ.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
