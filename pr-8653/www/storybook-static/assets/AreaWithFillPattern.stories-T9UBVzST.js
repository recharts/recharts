import{R as t}from"./iframe-Dny54qar.js";import{R as p}from"./zIndexSlice-CKwOp7a8.js";import{C as m}from"./ComposedChart-CgZAynu0.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-Do437hK9.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CBIwPB2i.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DYYITQ74.js";import"./index-CQeBt0Qp.js";import"./index-BeudN6lf.js";import"./RechartsWrapper-C8nIHdEM.js";import"./axisSelectors-BEjWoCu7.js";import"./polarAxisSelectors-CZgRit3B.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BAI5l1bp.js";import"./index-m4-HPrGi.js";import"./renderedTicksSlice-4TccMNMi.js";import"./index-B_FhtDwT.js";import"./fillDefinitions-DHVBlL3e.js";import"./CartesianChart-ByHwD3Yy.js";import"./chartDataContext-BKiowa_y.js";import"./CategoricalChart-DPejQ982.js";import"./useIsDotOffScreen-D4diwwJi.js";import"./dataEntryStyles-CuqdZv5D.js";import"./Label-BT3IJ1HC.js";import"./Text-C-prtLPF.js";import"./ZIndexLayer-DIj6FLvO.js";import"./Layer-D1PxC9tQ.js";import"./ActivePoints-Cbsfe29X.js";import"./Dot-BGVuJxer.js";import"./types-DdLpoW3_.js";import"./Symbols-BZBXkgce.js";import"./symbol-Bec7sHhx.js";import"./path-BBMZd4YL.js";import"./activeStyles-A5B8H3Fj.js";import"./useAnimationId-Dl_ucOQh.js";import"./SetGraphicalItem-Dm5ey-2x.js";import"./ActiveShapeUtils-1ceXnKHR.js";import"./Curve-C1viyaRE.js";import"./step-D8z678gm.js";import"./useEffectiveDataKey-B9ThkuSK.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
