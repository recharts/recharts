import{R as t}from"./iframe-BqD3Cz8S.js";import{R as p}from"./zIndexSlice-BT736LKD.js";import{C as m}from"./ComposedChart-BwLxXBsu.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-DcXRX0zT.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Mr45pHNS.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DO9D7BNY.js";import"./index-u2O-U2Xr.js";import"./index-B27iQVil.js";import"./RechartsWrapper-4xxS5bJ0.js";import"./axisSelectors-CmVkt0mI.js";import"./polarAxisSelectors-HVCoTB7z.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CypDg7ML.js";import"./index-B_bybSND.js";import"./renderedTicksSlice-DPWfFxKT.js";import"./index-CEGRpl4A.js";import"./fillDefinitions-7zB1LkLp.js";import"./CartesianChart-CC9aIdRz.js";import"./chartDataContext-lBal18WC.js";import"./CategoricalChart-2xeSgUqj.js";import"./getRadiusAndStrokeWidthFromDot-wuyH9rO8.js";import"./Layer-CKuN6Fus.js";import"./dataEntryStyles-yqrzoCmw.js";import"./Label-BAiFco2W.js";import"./Text-mt3nj6pY.js";import"./ZIndexLayer-UdrwQaYC.js";import"./ActivePoints-D6rLy6Bx.js";import"./Dot-D68BuMdz.js";import"./types-CsNTLv8Z.js";import"./activeStyles-D16icDjG.js";import"./useAnimationId-CYHLg0Ve.js";import"./Symbols-CPwe2z-R.js";import"./symbol-BTNMckjk.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BPmvVYBw.js";import"./ActiveShapeUtils-CiBDMWWe.js";import"./Curve-g_0_Zj04.js";import"./step-Ccjtrk_G.js";import"./useEffectiveDataKey-DNqSrBdt.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
