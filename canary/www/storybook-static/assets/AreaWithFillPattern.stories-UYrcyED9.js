import{R as t}from"./iframe-CnoVd_8e.js";import{R as p}from"./zIndexSlice-Zsyf6swR.js";import{C as m}from"./ComposedChart-BD3sdjm5.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-DTEwCE5d.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C7nEj3Xv.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DAu7biLL.js";import"./index-CAxsfznq.js";import"./index-B0TanY0E.js";import"./RechartsWrapper-CrBt6PjW.js";import"./axisSelectors-DGvmxJ2s.js";import"./polarAxisSelectors-CQRc8i_v.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CnsImnS_.js";import"./index-JhRc-Dut.js";import"./renderedTicksSlice-mGaxcpmH.js";import"./index-CHGYsvNW.js";import"./fillDefinitions-CEDcx9Jm.js";import"./CartesianChart-CeYrP8L5.js";import"./chartDataContext-DGDwMPv6.js";import"./CategoricalChart-BY9KjObd.js";import"./once-Cymp7K-m.js";import"./Layer-CqI3KvzE.js";import"./dataEntryStyles-Oq3eRI_q.js";import"./Label-POoquyfE.js";import"./Text-D50O3KIC.js";import"./ZIndexLayer-XYclabAE.js";import"./ActivePoints-B72EnQq9.js";import"./Dot-BXU5_du2.js";import"./types-BgHvzLmR.js";import"./Symbols-ytnZ4V5N.js";import"./symbol-BuqHi4oJ.js";import"./path-BBMZd4YL.js";import"./activeStyles-BesdWYZG.js";import"./useAnimationId-3kdzpKml.js";import"./SetGraphicalItem-BjgLSmkp.js";import"./useIsDotOffScreen-C4pT0uZB.js";import"./ActiveShapeUtils-DJOdCboD.js";import"./Curve-CwToZ1LO.js";import"./step-BSTon0M6.js";import"./useEffectiveDataKey-G4F1w6ib.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
