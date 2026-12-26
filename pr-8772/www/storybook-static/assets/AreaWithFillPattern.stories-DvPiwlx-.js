import{R as t}from"./iframe-DabUWUn0.js";import{R as p}from"./zIndexSlice-BJf4LB8I.js";import{C as m}from"./ComposedChart-Bk6Fwvof.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-BQOfJZoW.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CP-_Zx8e.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-aFg4f_oe.js";import"./index-DReIpD8-.js";import"./index-7BpXe_R1.js";import"./RechartsWrapper-y_6xbEW8.js";import"./axisSelectors-BFlwnFn8.js";import"./polarAxisSelectors-B7GeGqTo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-De5MHpkT.js";import"./index-CYy92Zzi.js";import"./renderedTicksSlice-Dr7IC7XW.js";import"./index-DR26ltC9.js";import"./fillDefinitions-CmW6Lr5C.js";import"./CartesianChart-Ao3cbRMz.js";import"./chartDataContext-raOMb37b.js";import"./CategoricalChart-CSqEWlkE.js";import"./once-Cymp7K-m.js";import"./Layer-BXURfu4H.js";import"./dataEntryStyles-MY0h5G2e.js";import"./Label-DVg1Hyrs.js";import"./Text-o32KNi8l.js";import"./ZIndexLayer-s3kuAGpR.js";import"./ActivePoints-BGbeKY90.js";import"./Dot-CnC99XVb.js";import"./types-Bmj7yXdv.js";import"./Symbols-D_v5307h.js";import"./symbol-Dw7WqtMj.js";import"./path-BBMZd4YL.js";import"./activeStyles-BqkwkOTq.js";import"./useAnimationId-mbFBB5hc.js";import"./SetGraphicalItem-BiXE1dYn.js";import"./useIsDotOffScreen-C5g14phD.js";import"./zoomAnimationRegistry-GgC2vKxn.js";import"./ActiveShapeUtils-D5rPaoQb.js";import"./Curve-CjbCrn3z.js";import"./step-Bxtj6puZ.js";import"./useEffectiveDataKey-CG_TwFhd.js";const rt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},it=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(n=(a=e.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{e as FillPattern,it as __namedExportsOrder,rt as default};
