import{R as t}from"./iframe-C6bib6iR.js";import{R as p}from"./zIndexSlice-BUDz7m2f.js";import{C as m}from"./ComposedChart-LaVRRTDk.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-BE19oxzP.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-lOtACm-c.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BE-Nx4jR.js";import"./index-C17quOFm.js";import"./index-dA2KoviY.js";import"./RechartsWrapper-BcEH1IKH.js";import"./axisSelectors-Cr5_xkvi.js";import"./polarAxisSelectors-BvfYfZkZ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-OAub5fTd.js";import"./index-BlTwU4dy.js";import"./renderedTicksSlice-CxpZ1O1X.js";import"./index-Dv4FZQFI.js";import"./fillDefinitions-BQiXExEN.js";import"./CartesianChart-BATr-Cbp.js";import"./chartDataContext-CIc7dPdH.js";import"./CategoricalChart-C8MuSSBj.js";import"./getMaxDotSize-eDY1-oag.js";import"./dataEntryStyles-F9jntvb3.js";import"./Label-ByYHnMYd.js";import"./Text-4e9EJsPR.js";import"./ZIndexLayer-BexQtvJw.js";import"./Layer-DprsjWbu.js";import"./ActivePoints-PISnTJki.js";import"./Dot-tRa_LA1C.js";import"./types-PpyAiVTt.js";import"./Symbols-D_tOKILT.js";import"./symbol-B9DxOg5g.js";import"./path-BBMZd4YL.js";import"./activeStyles-BvN9IPaW.js";import"./useAnimationId-CUIL3QB3.js";import"./SetGraphicalItem-C8FQ2_cv.js";import"./ActiveShapeUtils-DENnJQFI.js";import"./Curve-Zkfo37TJ.js";import"./step-DJt2hs7D.js";import"./useEffectiveDataKey-CJKLwxlQ.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
