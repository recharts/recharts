import{R as t}from"./iframe-BzgKEwhb.js";import{R as p}from"./zIndexSlice-CWAGUkAq.js";import{C as m}from"./ComposedChart-Dux7szts.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-DTR_OFJ5.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CE1_p5bd.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-D1ndK_cd.js";import"./index-C_4xm7Mp.js";import"./index-FLxcZdvu.js";import"./RechartsWrapper-DVJr0j6P.js";import"./axisSelectors-Rszag51z.js";import"./polarAxisSelectors-BHIxFa51.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-NrMlH5KJ.js";import"./index-CmderH_m.js";import"./renderedTicksSlice-CLT4b79e.js";import"./index-DVvPtIbM.js";import"./fillDefinitions-B96j-4J2.js";import"./CartesianChart-D3CuJ1n9.js";import"./chartDataContext-C8SLl799.js";import"./CategoricalChart-CSSBCepN.js";import"./getRadiusAndStrokeWidthFromDot-BBg_JKPb.js";import"./Layer-D6M9gH1C.js";import"./dataEntryStyles-CG9I44gj.js";import"./Label-CfOV_puI.js";import"./Text-B09C92r2.js";import"./ZIndexLayer-Cx3U76Ry.js";import"./ActivePoints-CdwPfVKk.js";import"./Dot-TtvTI-qO.js";import"./types-zcwJZOiV.js";import"./activeStyles-DENN3CJP.js";import"./useAnimationId-CB2saSGJ.js";import"./Symbols-B2BEC6Na.js";import"./symbol-B0m3QoYH.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem--9vUxmSu.js";import"./ActiveShapeUtils-D-kmlPHy.js";import"./Curve-CbxZBeaH.js";import"./step-ldFD3-jw.js";import"./useEffectiveDataKey-D7pMUO0s.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
