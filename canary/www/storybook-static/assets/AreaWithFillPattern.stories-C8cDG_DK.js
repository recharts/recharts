import{R as t}from"./iframe-BKGJjFnC.js";import{R as p}from"./zIndexSlice-BiAifgCT.js";import{C as m}from"./ComposedChart-mfzYA23c.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-Dgu_k1jO.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BKOrA6TO.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B8_ZRrOU.js";import"./index-DTmK0uWN.js";import"./index-CMji2Oew.js";import"./RechartsWrapper-C4p7XybG.js";import"./axisSelectors-D4E5BNrB.js";import"./polarAxisSelectors-Db_niTfN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DUHiiU4S.js";import"./index-B1u2Jduj.js";import"./renderedTicksSlice-DzGtIJeK.js";import"./index-CmaQj0-2.js";import"./fillDefinitions-w3X5B2wL.js";import"./CartesianChart-D-Lj7L5n.js";import"./chartDataContext-eicXhT1b.js";import"./CategoricalChart-dqq0SJJ3.js";import"./getRadiusAndStrokeWidthFromDot-ByRrZBUb.js";import"./Layer-BDPZfIoX.js";import"./dataEntryStyles-DgzChN0y.js";import"./Label-CGWji9dC.js";import"./Text--IS52FDy.js";import"./ZIndexLayer-DCPOrcaw.js";import"./ActivePoints-D18-uaGj.js";import"./Dot-93zpbuSo.js";import"./types-CwBHeChl.js";import"./activeStyles-WWAobHtA.js";import"./useAnimationId-COQFA1mP.js";import"./Symbols-Ckh_JpNO.js";import"./symbol-CX5-4cGS.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-Bq-gJoYF.js";import"./ActiveShapeUtils-DoY7ODZj.js";import"./Curve-DwX0h7P3.js";import"./step-CapgKn69.js";import"./useEffectiveDataKey-n1mgwaTX.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
