import{R as t}from"./iframe-CtulUv4G.js";import{R as p}from"./zIndexSlice-ZsWtqoy6.js";import{C as m}from"./ComposedChart-DEVTszgm.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-CdhR17Z_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BprNLFZP.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Bk7BLiIJ.js";import"./index-hWhLFGUV.js";import"./index-C0GMTYyz.js";import"./RechartsWrapper-DL0-5uqz.js";import"./axisSelectors-BiPiF0XT.js";import"./polarAxisSelectors-DpugXGbb.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DDey-cEE.js";import"./index-BFtSMnI2.js";import"./renderedTicksSlice-BaVZ0Bh5.js";import"./index-BHvYEmga.js";import"./fillDefinitions-Cvxtk0yS.js";import"./CartesianChart-ov2yrkbv.js";import"./chartDataContext-Bk-_kNER.js";import"./CategoricalChart-CZreooen.js";import"./useIsDotOffScreen-CP3XFyNX.js";import"./dataEntryStyles-Gwnus6bL.js";import"./Label-BmZxcZn9.js";import"./Text-DN2TpXJi.js";import"./ZIndexLayer-DBXbtuOb.js";import"./Layer-DCKx1UVE.js";import"./ActivePoints-C0EKXb6p.js";import"./Dot-CEw3PWp5.js";import"./types-BmC3RI_j.js";import"./Symbols-BZ1RoDQ3.js";import"./symbol-qOVMjO4X.js";import"./path-BBMZd4YL.js";import"./activeStyles-Ck9dFP2A.js";import"./useAnimationId-CxVGMR2Z.js";import"./SetGraphicalItem-BrMCrePp.js";import"./ActiveShapeUtils-BN1Z-zyX.js";import"./Curve-yBsx1U83.js";import"./step-DjmWGuCp.js";import"./useEffectiveDataKey-IVs5Qbs2.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
