import{R as t}from"./iframe-onB1np7J.js";import{R as p}from"./zIndexSlice-5Gas_rI7.js";import{C as m}from"./ComposedChart-eZTnVsyF.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-C3OoJsSD.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DPuRLb2Q.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-IW2FJQ1j.js";import"./index-BC5TVvnJ.js";import"./index-Cgudwudw.js";import"./RechartsWrapper-DyLMcEh3.js";import"./axisSelectors-BmXKXKG_.js";import"./polarAxisSelectors-xGnkqyer.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-B1g8FNOV.js";import"./index-DK7-Y6bH.js";import"./renderedTicksSlice-DgWCjD8S.js";import"./index-BRABWzEp.js";import"./fillDefinitions-BxM3uN7u.js";import"./CartesianChart-DFSswSdA.js";import"./chartDataContext-DaJC_VaS.js";import"./CategoricalChart-BdRHBa4I.js";import"./getMaxDotSize-BWTuErRR.js";import"./dataEntryStyles-BONXU8AP.js";import"./Label-Cfnk2W3H.js";import"./Text-Bq8E0Pil.js";import"./ZIndexLayer-C4AfchXU.js";import"./Layer-CUsu_2j9.js";import"./ActivePoints-C9Deswt3.js";import"./Dot-BO3VEWdU.js";import"./types-BRTHR7SU.js";import"./Symbols-B9nB6fAR.js";import"./symbol-D8MdEfaS.js";import"./path-BBMZd4YL.js";import"./activeStyles-WHgACugh.js";import"./useAnimationId-BIRH074a.js";import"./SetGraphicalItem-BEelELEg.js";import"./ActiveShapeUtils-CASSF5Ub.js";import"./Curve-C2mc5coF.js";import"./step-Ca_rmgF4.js";import"./useEffectiveDataKey-Dbce5Dam.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
