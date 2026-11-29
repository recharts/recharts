import{R as t}from"./iframe-3Il-6EKV.js";import{R as p}from"./zIndexSlice-R2GrKf5v.js";import{C as m}from"./ComposedChart-CxhFHeqT.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-BEOt9sJa.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DWr6cYN1.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-Dgg6qtSz.js";import"./index-BVF0kXHx.js";import"./index-1nXePcyN.js";import"./RechartsWrapper-s6Vs5Xpk.js";import"./axisSelectors-DCnWkJVk.js";import"./polarAxisSelectors-fwlxABjh.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BAKTnjax.js";import"./index-ci5i4wie.js";import"./index-WxTRzxAc.js";import"./renderedTicksSlice-CNgYWrGR.js";import"./index-COioUcWp.js";import"./fillDefinitions-DSzXNzWY.js";import"./CartesianChart-DX5gv-no.js";import"./chartDataContext-CqchZXTT.js";import"./CategoricalChart-DYbGd5bt.js";import"./getRadiusAndStrokeWidthFromDot-DfVwrxvI.js";import"./Layer-Dxbn270H.js";import"./dataEntryStyles-Ys591qFx.js";import"./Label-BleBNECW.js";import"./Text-DypPSdGW.js";import"./ZIndexLayer-DbqtyGyr.js";import"./ActivePoints-CsIXbrkR.js";import"./Dot-BiGnivZU.js";import"./types-BeYmPwAQ.js";import"./activeStyles-CnXixr5S.js";import"./useAnimationId-C9nBTiBH.js";import"./Symbols-BEmpWtmF.js";import"./symbol-jiS3uqEh.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-B3UvekQK.js";import"./ActiveShapeUtils-DMxtnaFo.js";import"./Curve-BCv1reWL.js";import"./step-DGQmTggn.js";import"./useEffectiveDataKey-C0cx-fvf.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
