import{R as t}from"./iframe-C3LuKeu5.js";import{R as p}from"./zIndexSlice-D7YuBunP.js";import{C as m}from"./ComposedChart-dCZOqWrs.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-CYC0Ar0u.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CfRyrFc8.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BT5Z6NBc.js";import"./index-Bj_4e7Ax.js";import"./index-CH1bz6K6.js";import"./RechartsWrapper-C4uL4WvF.js";import"./axisSelectors-DEuqjOVq.js";import"./viewport-DjiaIk91.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DpLxRa2P.js";import"./index-CL8_z5f6.js";import"./renderedTicksSlice-JhGRarrV.js";import"./index-DBqY3nX0.js";import"./fillDefinitions-CoKSLc8k.js";import"./CartesianChart-Cz2rX60h.js";import"./chartDataContext-4oI2m_f2.js";import"./CategoricalChart-BbQv1lDW.js";import"./once-Cymp7K-m.js";import"./Layer-BEbWYaFf.js";import"./dataEntryStyles-GKMWCIWl.js";import"./Label-Hn7FHlXG.js";import"./Text-DMS1A51B.js";import"./ZIndexLayer-DjjWLIvu.js";import"./ActivePoints-CyNlQuZF.js";import"./Dot-BTuWTO85.js";import"./types-CcRZO7Hy.js";import"./Symbols-gnxOnTNS.js";import"./symbol-BA5-9k00.js";import"./path-BBMZd4YL.js";import"./activeStyles-DCW8jfR5.js";import"./useAnimationId-BJfcpnqf.js";import"./SetGraphicalItem-CwqrU6vt.js";import"./useIsDotOffScreen-BMFuJZih.js";import"./zoomAnimationRegistry-BKBVsERT.js";import"./ActiveShapeUtils-BAZlOz39.js";import"./Curve-BspcUyZN.js";import"./step-BqjvTLVM.js";import"./useEffectiveDataKey-D03zpfMB.js";const rt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},it=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
