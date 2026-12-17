import{R as t}from"./iframe-DkI7AxNy.js";import{R as p}from"./zIndexSlice-DUtlLSVy.js";import{C as m}from"./ComposedChart-BqgqvRh2.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-DcdEzo2N.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BX2N-6Zm.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DBkhur-z.js";import"./index-UfLQ117P.js";import"./index-DrjVzL2x.js";import"./RechartsWrapper-D9QFgefz.js";import"./axisSelectors-D6-pPTzY.js";import"./polarAxisSelectors-CxLr9SDH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-8NhOQnT4.js";import"./index-D9UxV_BF.js";import"./renderedTicksSlice-BdDC14xT.js";import"./index-BseWBipC.js";import"./fillDefinitions-C9pU1Ni0.js";import"./CartesianChart-UEMa6PK6.js";import"./chartDataContext-DzlxxKTE.js";import"./CategoricalChart-CK2lmkR9.js";import"./getMaxDotSize-BxN60S30.js";import"./dataEntryStyles-CIsaa1Ed.js";import"./Label-B_0P_Bzf.js";import"./Text-CVlsF6Eh.js";import"./ZIndexLayer-Bq3ZtFY7.js";import"./Layer-BRuLR50D.js";import"./ActivePoints-2kUBsfpU.js";import"./Dot-DKWELDXI.js";import"./types-B2gkiDU1.js";import"./Symbols-DMFoDkW7.js";import"./symbol-4w79xjWe.js";import"./path-BBMZd4YL.js";import"./activeStyles-DxQuOQvy.js";import"./useAnimationId-BezCjxqk.js";import"./SetGraphicalItem-Cko4JjLQ.js";import"./ActiveShapeUtils-DzmPcg37.js";import"./Curve-BM9wnBbj.js";import"./step-p4_Ei4XC.js";import"./useEffectiveDataKey-BMnCc46X.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
