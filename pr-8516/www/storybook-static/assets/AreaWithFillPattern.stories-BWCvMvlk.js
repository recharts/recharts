import{R as t}from"./iframe-DuznBmXJ.js";import{R as p}from"./zIndexSlice-B-VWaANw.js";import{C as m}from"./ComposedChart-RcifMlrl.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-DNDB46WN.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-68bRFYiJ.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DhVK2rcn.js";import"./index-DE5G51e7.js";import"./index-CFs1FYJA.js";import"./RechartsWrapper-C3GwGo3I.js";import"./axisSelectors-budk_OOT.js";import"./polarAxisSelectors-DsN9xP2F.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bt6_Dju8.js";import"./index-4KvPY20m.js";import"./index-DCq1LPDV.js";import"./renderedTicksSlice-DjS0P7KU.js";import"./index-CAhOL3hk.js";import"./fillDefinitions-O6icsZAM.js";import"./CartesianChart-DuHmtPqk.js";import"./chartDataContext-D6VqC7vo.js";import"./CategoricalChart-DdlgMLPk.js";import"./getRadiusAndStrokeWidthFromDot-BcjN-XXZ.js";import"./Layer-CzUgFq5Z.js";import"./dataEntryStyles-DuJMscG2.js";import"./Label-ReAE7ceX.js";import"./Text-6KLHsc08.js";import"./ZIndexLayer-C5glvk57.js";import"./ActivePoints-BUqKyT8q.js";import"./Dot-CFW_ly3O.js";import"./types-DFQDuy-C.js";import"./activeStyles-Dn_EGORr.js";import"./useAnimationId-BTUCrktk.js";import"./Symbols-DwBLtkmY.js";import"./symbol-3pC7BsIl.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CB9WC7S7.js";import"./ActiveShapeUtils-DuHfxl2_.js";import"./Curve-C6NOWXmM.js";import"./step-D_-2enQl.js";import"./useZoomAwareAnimation-Cu7w789F.js";import"./useEffectiveDataKey-CRNkNcSV.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
