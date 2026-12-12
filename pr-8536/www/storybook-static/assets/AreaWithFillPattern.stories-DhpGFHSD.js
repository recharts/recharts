import{R as t}from"./iframe-Cl8ahVzh.js";import{R as p}from"./zIndexSlice-wGXXZMhr.js";import{C as m}from"./ComposedChart-Sd6BEIwc.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-D_KKjVY0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dtt17sD1.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DQmn9LHK.js";import"./index-0XSO-96B.js";import"./index-CuAgs42p.js";import"./RechartsWrapper-DrOP0iCy.js";import"./axisSelectors-BVR3MIK4.js";import"./polarAxisSelectors-D4evIT1j.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BZ0ysW9p.js";import"./index-J29_SwE5.js";import"./renderedTicksSlice-CNK9q0dq.js";import"./index-BI9YfXo3.js";import"./fillDefinitions-CozX01Ls.js";import"./CartesianChart-F1XMJloG.js";import"./chartDataContext-sSAGHY-O.js";import"./CategoricalChart-nyx6s0D7.js";import"./getRadiusAndStrokeWidthFromDot-BmMUmE9H.js";import"./Layer-BdKtCQBN.js";import"./dataEntryStyles-DXlfGFQS.js";import"./Label-CWVszOgI.js";import"./Text-Ne_6Fc6s.js";import"./ZIndexLayer-CSqe0lxP.js";import"./ActivePoints--70uDyfw.js";import"./Dot-BIxnMTSP.js";import"./types-Cv2Rthn_.js";import"./activeStyles-DP6MNN7L.js";import"./useAnimationId-kw2uBcLp.js";import"./Symbols-CytBByR4.js";import"./symbol-CjskKX_U.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-IxpxssEk.js";import"./ActiveShapeUtils-B0NxzrzT.js";import"./Curve-CkNahZfS.js";import"./step-CKCVYll_.js";import"./useEffectiveDataKey-BBlWQMLo.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
