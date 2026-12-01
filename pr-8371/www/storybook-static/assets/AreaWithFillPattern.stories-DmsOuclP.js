import{R as t}from"./iframe-u1xCTAW2.js";import{R as p}from"./zIndexSlice-BuBApvkl.js";import{C as m}from"./ComposedChart-DADK0PYi.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-BzM3ErMk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cw7JMETi.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BgVjGbC9.js";import"./index-Cg0cU_uw.js";import"./index-C6DwbUyl.js";import"./RechartsWrapper-DwrQi-1d.js";import"./axisSelectors-Bp7MKrku.js";import"./polarAxisSelectors-DPnnWi84.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BOsEBQmo.js";import"./index-RzvIT3DF.js";import"./index-92KwmuRc.js";import"./renderedTicksSlice-CsT9hj6E.js";import"./index-BGvo_Mkz.js";import"./fillDefinitions-qbJJd4kg.js";import"./CartesianChart-B-KwrFm1.js";import"./chartDataContext-ClF65Mmp.js";import"./CategoricalChart-y76Q3jeo.js";import"./getRadiusAndStrokeWidthFromDot-Do0we-vZ.js";import"./Layer-CaQKJFkG.js";import"./dataEntryStyles-WstE-dSO.js";import"./Label-CxV6AjGt.js";import"./Text-CWLns9Dt.js";import"./ZIndexLayer-Do12BoKr.js";import"./ActivePoints-DIy9IpG7.js";import"./Dot-0eUAQZVH.js";import"./types-CUKKA6L7.js";import"./activeStyles-in0opgbm.js";import"./useAnimationId-BTQzrLH6.js";import"./Symbols-sMIlV0cB.js";import"./symbol-Bk6FPoQI.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BbxXO6a3.js";import"./ActiveShapeUtils-R88qMPyv.js";import"./Curve-B8qUWD5P.js";import"./step-DWKfUSYT.js";import"./useZoomAwareAnimation-BKu6fE8y.js";import"./useEffectiveDataKey-DL1rIyOy.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
