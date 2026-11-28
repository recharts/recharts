import{R as t}from"./iframe-BdpCzGqu.js";import{R as p}from"./zIndexSlice-DayV1G5v.js";import{C as m}from"./ComposedChart-CtuBguUR.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-D3HvVlO2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D1p0wi-3.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-C1ya2Wlg.js";import"./index-DQ4v35bN.js";import"./index-CqNZ9ldg.js";import"./RechartsWrapper-DkGCsAhd.js";import"./axisSelectors-D_X1DQPD.js";import"./polarAxisSelectors-CtV-vhMj.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BX1aDndF.js";import"./index-CE9lIKsR.js";import"./index-nNnnvDWz.js";import"./renderedTicksSlice-BLCcjwa_.js";import"./index-C5JhnkJx.js";import"./fillDefinitions-BJyScwPN.js";import"./CartesianChart-DxXz6ODV.js";import"./chartDataContext-BTQoufxn.js";import"./CategoricalChart-CCmyjZdZ.js";import"./getRadiusAndStrokeWidthFromDot-C87bW0pc.js";import"./Layer-D0xDKWeu.js";import"./dataEntryStyles-Dqlrlsux.js";import"./Label-bYXYNfoE.js";import"./Text-D7WLjuUi.js";import"./ZIndexLayer-BkQKyrx2.js";import"./ActivePoints-9ZUR0vZL.js";import"./Dot-Dy1JwoVv.js";import"./types-CE7IHah8.js";import"./activeStyles-DZO2l5xV.js";import"./useAnimationId-DpnKdLqL.js";import"./Symbols-CIwhmlGO.js";import"./symbol-BiuKElIR.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-FxQgH1LC.js";import"./ActiveShapeUtils-BKNAmvDg.js";import"./Curve-B-N7yjAP.js";import"./step-DiChhlLk.js";import"./useEffectiveDataKey-F0ltcMZE.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
