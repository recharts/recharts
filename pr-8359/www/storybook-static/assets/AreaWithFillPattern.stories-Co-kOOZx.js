import{R as t}from"./iframe-De6ixBlQ.js";import{R as p}from"./zIndexSlice-CPUpv7mz.js";import{C as m}from"./ComposedChart-Cr-HCLym.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-BIrGw-_-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CxtH85yf.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-C6GANHpM.js";import"./index-a7LkD3TA.js";import"./index-COXk3YXK.js";import"./RechartsWrapper-BGaVVsOx.js";import"./axisSelectors-CIJ_M7Ag.js";import"./polarAxisSelectors-DKVk6D_7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-tr8OMB99.js";import"./index-ClmbjtjF.js";import"./index-Ckzvqs9s.js";import"./renderedTicksSlice-B1QMItVY.js";import"./index-BEwZwLoB.js";import"./fillDefinitions-CeYlGS3E.js";import"./CartesianChart-BSKbGFvw.js";import"./chartDataContext-Cks4JwNB.js";import"./CategoricalChart-IrJt1uCU.js";import"./getRadiusAndStrokeWidthFromDot-BsvLm7xT.js";import"./Layer-CXOHQknq.js";import"./dataEntryStyles-D6fFmwbe.js";import"./Label-CR2EuxdA.js";import"./Text-BNoMOoec.js";import"./ZIndexLayer-B70XrTLG.js";import"./ActivePoints-BgPGY9lH.js";import"./Dot-DvGQ7gao.js";import"./types-7n56HYB-.js";import"./activeStyles-CWYsPoZO.js";import"./useAnimationId-CacLCVJo.js";import"./Symbols-kEG3Znr-.js";import"./symbol-CIjqThw7.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CZKnDe4J.js";import"./ActiveShapeUtils-BbzGabfA.js";import"./Curve-WaAczhUF.js";import"./step-V-WsPLN1.js";import"./useZoomAwareAnimation-BUEC4QAa.js";import"./useEffectiveDataKey-Det62Cri.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
