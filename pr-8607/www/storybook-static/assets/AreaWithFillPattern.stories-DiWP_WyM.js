import{R as t}from"./iframe-Bsiqf5L9.js";import{R as p}from"./zIndexSlice-BtFxdVVn.js";import{C as m}from"./ComposedChart-CJhLyP6r.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-Ctx0NDWI.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-RiLnAocm.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dw1QhBQ3.js";import"./index-Q9jHvu5G.js";import"./index-tuKCILw5.js";import"./RechartsWrapper-VTogq3Nj.js";import"./axisSelectors-CHOwGOcT.js";import"./polarAxisSelectors-mpL_KbA3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CzZoZ92C.js";import"./index-x54Nc6U7.js";import"./renderedTicksSlice-N2rXVHvr.js";import"./index-BEz1md2d.js";import"./fillDefinitions-CkkvUX9g.js";import"./CartesianChart-CbgVOqbr.js";import"./chartDataContext-0BvD4f3N.js";import"./CategoricalChart-DdHs2k1L.js";import"./getRadiusAndStrokeWidthFromDot-C6E7KdT4.js";import"./Layer-Dqt3Z0R9.js";import"./dataEntryStyles-BCzacjsc.js";import"./Label-B0UTO_3e.js";import"./Text-jggmhcwn.js";import"./ZIndexLayer-DyICkgf2.js";import"./ActivePoints-CMhoDKzc.js";import"./Dot-CKNUsqIP.js";import"./types-DGxwMWLN.js";import"./activeStyles-Bmyi1TBi.js";import"./useAnimationId-CauM5rrq.js";import"./Symbols-CKsZkyti.js";import"./symbol-DAiPaYKw.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-B2OES0_V.js";import"./ActiveShapeUtils-CkphYTFA.js";import"./Curve-CIh_YzAe.js";import"./step-BjEBKYKl.js";import"./useEffectiveDataKey-CkhX-iCr.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
