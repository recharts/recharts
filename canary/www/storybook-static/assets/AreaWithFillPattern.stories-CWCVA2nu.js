import{R as t}from"./iframe-ictCHNyT.js";import{R as p}from"./zIndexSlice-DjYUX2iu.js";import{C as m}from"./ComposedChart-heQios23.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-CA67n2xf.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CiASaG_G.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BGOzl3iC.js";import"./index-DPK2Svme.js";import"./index-E0gFRcaH.js";import"./RechartsWrapper-VRA9jgHl.js";import"./axisSelectors-KIYJiDBK.js";import"./polarAxisSelectors-CXjsaT0h.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CAyFqS-w.js";import"./index-6l9UZB18.js";import"./renderedTicksSlice-1K0sGoCN.js";import"./index-Bq3d8nIh.js";import"./fillDefinitions-BAel5jiD.js";import"./CartesianChart-CdLpSKnH.js";import"./chartDataContext-5bjR7VoJ.js";import"./CategoricalChart-BRSVDJll.js";import"./useIsDotOffScreen-BL7Bk2Wg.js";import"./dataEntryStyles-DV46PUOK.js";import"./Label-FKm0yEkx.js";import"./Text-BoA2heJz.js";import"./ZIndexLayer-7R_G3qA3.js";import"./Layer-BLL7Rb2N.js";import"./ActivePoints-C5BlsxIt.js";import"./Dot-BH5UnWZD.js";import"./types-DYHgoH3P.js";import"./Symbols-DZE2Zsex.js";import"./symbol-DM-dVgOs.js";import"./path-BBMZd4YL.js";import"./activeStyles-Bw51hVMV.js";import"./useAnimationId-QmEGd9NW.js";import"./SetGraphicalItem-2i9Bnl__.js";import"./ActiveShapeUtils-DoSE4D0M.js";import"./Curve-CT5s5DIm.js";import"./step-icVLEgcf.js";import"./useEffectiveDataKey-Qoctu4jF.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
