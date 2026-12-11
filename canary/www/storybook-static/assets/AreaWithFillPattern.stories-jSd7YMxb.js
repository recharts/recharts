import{R as t}from"./iframe-ZTG7ap6n.js";import{R as p}from"./zIndexSlice-BssF6Gob.js";import{C as m}from"./ComposedChart-qjHcsaec.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-De_Fecjn.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-JYWrMGEv.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-RZJtF3TN.js";import"./index-DLufCLUO.js";import"./index-CEAUz9EW.js";import"./RechartsWrapper-CCyE-Kce.js";import"./axisSelectors-BN_YjZJc.js";import"./polarAxisSelectors-BYGASpwF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BA6iOq-6.js";import"./index-CdzbMHYg.js";import"./renderedTicksSlice-CTmc1A8J.js";import"./index-CK8RYgqQ.js";import"./fillDefinitions-hRAMu3Kw.js";import"./CartesianChart-vv4_9jbw.js";import"./chartDataContext-DQr541se.js";import"./CategoricalChart-CVjMb7Bk.js";import"./getRadiusAndStrokeWidthFromDot-DkU5eemH.js";import"./Layer-hwCODUu4.js";import"./dataEntryStyles-B80Jugb1.js";import"./Label-CB9Rl9MT.js";import"./Text-CG0LXfsh.js";import"./ZIndexLayer-DGzcFmx5.js";import"./ActivePoints-DFRGKqZm.js";import"./Dot-Cod5GJXJ.js";import"./types-TnVxg3ou.js";import"./activeStyles-CPT5cIRD.js";import"./useAnimationId-CdBnyWtP.js";import"./Symbols-MHhATWkf.js";import"./symbol-DssWsUDU.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CBkNWGyy.js";import"./ActiveShapeUtils-DZMg2xLd.js";import"./Curve-Dry5U0vR.js";import"./step-CDYtnyIC.js";import"./useEffectiveDataKey-CHp3vEbs.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
