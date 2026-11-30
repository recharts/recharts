import{R as t}from"./iframe-DGpydBRS.js";import{R as p}from"./zIndexSlice-CSfHXNZL.js";import{C as m}from"./ComposedChart-DcNWPqxJ.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-BYRRpXQc.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DiMyXUkr.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-fCOynwQ0.js";import"./index-CWRM2hM6.js";import"./index-CsLNsi4p.js";import"./RechartsWrapper-CzvwkwrF.js";import"./axisSelectors-CMM1iHSI.js";import"./polarAxisSelectors-B8sjy7Dp.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bpjc8bNk.js";import"./index-C6jv6x9o.js";import"./index-Bt8X7UMl.js";import"./renderedTicksSlice-QrlVBCZA.js";import"./index-RmSVpRLj.js";import"./fillDefinitions-DMvLYfWA.js";import"./CartesianChart-CHsSdF_z.js";import"./chartDataContext-BRFzdDXM.js";import"./CategoricalChart-CStB4SO8.js";import"./getRadiusAndStrokeWidthFromDot-BaEXwx1c.js";import"./Layer-Caipigic.js";import"./dataEntryStyles-DwQoIkvM.js";import"./Label-Cny6kGcP.js";import"./Text-CKNS-CXa.js";import"./ZIndexLayer-B9wln-bc.js";import"./ActivePoints-Di6izkpy.js";import"./Dot-DH8PnNOR.js";import"./types-YXtUh4DU.js";import"./activeStyles-CLv-QTNf.js";import"./useAnimationId-CfwzM10p.js";import"./Symbols-D6tgrxJM.js";import"./symbol-BkLbKY6F.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DX1y49cD.js";import"./ActiveShapeUtils-BYH3ugyg.js";import"./Curve-9BUG1fYM.js";import"./step-C4r9joge.js";import"./useEffectiveDataKey-xJjHDo4_.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
