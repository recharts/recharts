import{R as t}from"./iframe-BA7QVXxN.js";import{R as p}from"./zIndexSlice-D7bKUk46.js";import{C as m}from"./ComposedChart-DLjemauP.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-Co-fTrVy.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps--2i8RZVc.js";import"./get-BEUZq02C.js";import"./redux-toolkit.esm-afpcqKSV.js";import"./index-BOcqNRJz.js";import"./index-B9FJ5wZc.js";import"./RechartsWrapper-BXkkRg2P.js";import"./axisSelectors-DltkTFPT.js";import"./polarAxisSelectors-B8UrhRk2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BJE1Y8ue.js";import"./index-D8uoLT-K.js";import"./renderedTicksSlice-CclRmuhF.js";import"./index-CC6ZpizU.js";import"./fillDefinitions-D7jSW3ok.js";import"./CartesianChart-C5w5tOup.js";import"./chartDataContext-BuLZY6ZL.js";import"./CategoricalChart-CpqbXFiQ.js";import"./getRadiusAndStrokeWidthFromDot-C7HJOKF3.js";import"./Layer-_jU1rCNQ.js";import"./dataEntryStyles-BiGy_yfU.js";import"./Label-DR6-Bkx1.js";import"./Text-DHpvhkL_.js";import"./ZIndexLayer-s2q93Su0.js";import"./ActivePoints-BIT9xbct.js";import"./Dot-Cpls8Ybw.js";import"./types-DnW5PG-1.js";import"./activeStyles-DGkfXEZk.js";import"./useAnimationId-BE1tZxJY.js";import"./Symbols-CfVIu7XR.js";import"./symbol-DUkR3_hJ.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DqL0jH5r.js";import"./ActiveShapeUtils-DAFZx3Ui.js";import"./Curve-BqxecDZ9.js";import"./step-Bv2MaE0e.js";import"./useEffectiveDataKey-Chtbfbi_.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
