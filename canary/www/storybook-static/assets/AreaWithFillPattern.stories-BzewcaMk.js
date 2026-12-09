import{R as t}from"./iframe-DQOAmXcU.js";import{R as p}from"./zIndexSlice-BHxdG0eD.js";import{C as m}from"./ComposedChart-CdDtI23-.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-yiuxA-Ys.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B36aOpjU.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DHi559Pz.js";import"./index-Bzs-kuJs.js";import"./index-DCeX_EH2.js";import"./RechartsWrapper-BEWF1752.js";import"./axisSelectors-BT-_KfjJ.js";import"./polarAxisSelectors-pHCjWMvw.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BRZIKywi.js";import"./index-Bn8UlDe2.js";import"./renderedTicksSlice-Nls2OtQr.js";import"./index-FMe3nULd.js";import"./fillDefinitions-CQt3Rc5G.js";import"./CartesianChart-0sc2YReA.js";import"./chartDataContext-CMgHhmbr.js";import"./CategoricalChart-BuZJy4dw.js";import"./getRadiusAndStrokeWidthFromDot-Bn6FzhqG.js";import"./Layer-BIWco3kD.js";import"./dataEntryStyles-CQC13_2Y.js";import"./Label-D0fHQ6cG.js";import"./Text-Bl7kUhCJ.js";import"./ZIndexLayer-Bdn-CnyY.js";import"./ActivePoints-C8I9oozQ.js";import"./Dot-B0H0K0ZE.js";import"./types-BOdBD7e1.js";import"./activeStyles-DLfxCB_O.js";import"./useAnimationId-D9ahEs-A.js";import"./Symbols-QNsmNUjk.js";import"./symbol-hvNUsktF.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DcgUhPHu.js";import"./ActiveShapeUtils-BFGOqC07.js";import"./Curve-DreFIyA4.js";import"./step-BjBnqLFZ.js";import"./useEffectiveDataKey-BOhWbaMf.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
