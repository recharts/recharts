import{R as t}from"./iframe-w9uUcoNk.js";import{R as p}from"./zIndexSlice-UMGhMU1y.js";import{C as m}from"./ComposedChart-DYvrn4-x.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-Bdppc2p4.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BO6DRmFD.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm--0GDSADe.js";import"./index-B4KylwHn.js";import"./index-DRTo_VhI.js";import"./RechartsWrapper-I8DBOn1k.js";import"./axisSelectors-CrWcjGnA.js";import"./polarAxisSelectors-CCbDytFC.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CY7fEEMt.js";import"./index-DOCQc40c.js";import"./renderedTicksSlice-B_N4tGjj.js";import"./index-CzvtJJxi.js";import"./fillDefinitions-CZ-PqotW.js";import"./CartesianChart-DdhGzr2z.js";import"./chartDataContext-BlBgw-tK.js";import"./CategoricalChart-DFq0i0FX.js";import"./getRadiusAndStrokeWidthFromDot-BxxS9thP.js";import"./Layer-CWCH9YSe.js";import"./dataEntryStyles-maROXGfp.js";import"./Label-OnY-iEki.js";import"./Text-DY3fR77E.js";import"./ZIndexLayer-Cf9xMtBD.js";import"./ActivePoints-9_bHzaYp.js";import"./Dot-CvO78gQA.js";import"./types-5fzqhFQ4.js";import"./activeStyles-DyUPmDkI.js";import"./useAnimationId-AW786eAu.js";import"./Symbols-05L-YrEg.js";import"./symbol-D3_668z4.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BMQyT1Sl.js";import"./ActiveShapeUtils-BsTYqOFc.js";import"./Curve-BcloGtXr.js";import"./step-TimuL32p.js";import"./useEffectiveDataKey-UdvR7d2R.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
