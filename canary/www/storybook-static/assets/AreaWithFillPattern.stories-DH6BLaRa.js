import{R as t}from"./iframe-CYqf7mCk.js";import{R as p}from"./zIndexSlice-DqONaDym.js";import{C as m}from"./ComposedChart-MpmNekd7.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-DUz2dE9y.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CLe8w6bx.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DwDObLqs.js";import"./index-D_Udw7MK.js";import"./index-kH8Oy67M.js";import"./RechartsWrapper-MrhJX1tl.js";import"./axisSelectors-0MzsLcU0.js";import"./polarAxisSelectors-C8joaj0_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-sfxRkdBj.js";import"./index-BMCYX_3W.js";import"./renderedTicksSlice-CfSrApxA.js";import"./index-DFnI_Eur.js";import"./fillDefinitions-CKd4-b3h.js";import"./CartesianChart-BnS7_Psl.js";import"./chartDataContext-Deqk0ZmC.js";import"./CategoricalChart-BF2mjcXC.js";import"./getRadiusAndStrokeWidthFromDot-BadEaWUU.js";import"./Layer-Co0QsTXH.js";import"./dataEntryStyles-C2j3c6JQ.js";import"./Label-DE37C7u-.js";import"./Text-D__sUIgm.js";import"./ZIndexLayer-hE2UqFuc.js";import"./ActivePoints-D-Ja7ZYv.js";import"./Dot-Dkxk--mG.js";import"./types-DLpWs_5n.js";import"./activeStyles-DQlaU700.js";import"./useAnimationId-rGhL81YG.js";import"./Symbols-RjR-7sAH.js";import"./symbol-Begw4ikV.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-D2tte9xz.js";import"./ActiveShapeUtils-B9hUjzBn.js";import"./Curve-C_cMLSJv.js";import"./step-CwCAoWC2.js";import"./useEffectiveDataKey-DiTs3qOn.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
