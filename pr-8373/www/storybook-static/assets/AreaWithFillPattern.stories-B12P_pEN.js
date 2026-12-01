import{R as t}from"./iframe-YL_PP-H5.js";import{R as p}from"./zIndexSlice-o_Jl1Ctz.js";import{C as m}from"./ComposedChart-DofSlwCY.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-CReB7LWz.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B0tSW02r.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DNbf2XK8.js";import"./index-CjpWKSVx.js";import"./index-D6wf5sSY.js";import"./RechartsWrapper-BOOiVFMR.js";import"./axisSelectors-Dw_Mz6Hu.js";import"./polarAxisSelectors-D02YtfXO.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DJbSUCWJ.js";import"./index-Dbh-3tEP.js";import"./index-BNsGIccR.js";import"./renderedTicksSlice-CPkPmtwf.js";import"./index-oIggyM64.js";import"./fillDefinitions-DaFeBWfD.js";import"./CartesianChart-Bp-JkeVK.js";import"./chartDataContext-DQuQmbIQ.js";import"./CategoricalChart-CsCSFqJf.js";import"./getRadiusAndStrokeWidthFromDot-B05c-6Xy.js";import"./Layer-A6O24vVi.js";import"./dataEntryStyles-htO4cNd7.js";import"./Label-CG-lSyxE.js";import"./Text-DpYX2Y7U.js";import"./ZIndexLayer-GPN48Rn9.js";import"./ActivePoints-EAka79GY.js";import"./Dot-8PDsIlUS.js";import"./types-BFtAwCKs.js";import"./activeStyles-CwMfwsK0.js";import"./useAnimationId-JZiSQk5y.js";import"./Symbols-CS6I9NHa.js";import"./symbol-BxcplN43.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DoVSHjTh.js";import"./ActiveShapeUtils-Cp55-W_J.js";import"./Curve-CpaufJAs.js";import"./step-CEd-fObd.js";import"./useZoomAwareAnimation-CjB_oD6F.js";import"./useEffectiveDataKey-DNdBFgb_.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
