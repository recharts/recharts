import{R as t}from"./iframe-ClcNgFTC.js";import{R as p}from"./zIndexSlice-D233-VNj.js";import{C as m}from"./ComposedChart-DjPDYPxP.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-BpgPXVHb.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CKCRfi8N.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-qbKRCG9A.js";import"./index-DvFSo5ex.js";import"./index-BzE-vFwU.js";import"./RechartsWrapper-Bl6Lkyte.js";import"./axisSelectors-zxMaK5W6.js";import"./polarAxisSelectors-BZaznLRW.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CBHX-s7o.js";import"./index-CdbA7dA8.js";import"./renderedTicksSlice-CXmbDB1A.js";import"./index-Dg-K2FGP.js";import"./fillDefinitions-BEWpEGBq.js";import"./CartesianChart-N_KtqU3o.js";import"./chartDataContext-B2QIWOHQ.js";import"./CategoricalChart-C2Cb2kLj.js";import"./getRadiusAndStrokeWidthFromDot-DNsLqDTA.js";import"./Layer-CatI_X8K.js";import"./dataEntryStyles-BVXJ88qW.js";import"./Label-CXVJS4Fl.js";import"./Text-CDlRKyU_.js";import"./ZIndexLayer-BlhjkUD_.js";import"./ActivePoints-DG4mzg1J.js";import"./Dot-DfgM3xKP.js";import"./types-BVUn1IMf.js";import"./activeStyles-BxjK7hs-.js";import"./useAnimationId-CFCIrllZ.js";import"./Symbols-CACwGWvj.js";import"./symbol-CpI2OFMx.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-ClT7COTO.js";import"./ActiveShapeUtils-JkULlDZa.js";import"./Curve-D_ZZSaf4.js";import"./step-BuDUCLZt.js";import"./useEffectiveDataKey-BnQ73eu9.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
