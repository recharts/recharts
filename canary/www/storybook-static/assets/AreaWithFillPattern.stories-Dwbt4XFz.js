import{R as t}from"./iframe-de_iHg7s.js";import{R as p}from"./zIndexSlice-BxYYqZ07.js";import{C as m}from"./ComposedChart-EO92AtHg.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-CT073VHQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B3y8yVXc.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-D33U7jXK.js";import"./index-DVX_qNoT.js";import"./index-DSF_1H5X.js";import"./RechartsWrapper-Bq99EamB.js";import"./axisSelectors-CNVKbFNz.js";import"./polarAxisSelectors-1GuFaS2O.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DK4LpQ2Y.js";import"./index-DYoePCKx.js";import"./index-CW8QIe0z.js";import"./renderedTicksSlice-AjKaEQMd.js";import"./index-Ck8bdvFQ.js";import"./fillDefinitions-CPXFx2mX.js";import"./CartesianChart-9gDdvWTT.js";import"./chartDataContext-CAsA25n0.js";import"./CategoricalChart-DAms0fKp.js";import"./getRadiusAndStrokeWidthFromDot-C1S3NjuI.js";import"./Layer-D47fj02h.js";import"./dataEntryStyles-B2IS8F-8.js";import"./Label-CVnnmEII.js";import"./Text-CRBpC81N.js";import"./ZIndexLayer-DR-wNcjM.js";import"./ActivePoints-Bi29oxuk.js";import"./Dot-CHRS3fO4.js";import"./types-DjcqQXp1.js";import"./activeStyles-C0nKBMtR.js";import"./useAnimationId-DG6sRNYx.js";import"./Symbols-BDOrpCEX.js";import"./symbol-CvFcjDT6.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DnfpyR3Q.js";import"./ActiveShapeUtils-BT3KYPD3.js";import"./Curve-BXFWVWVT.js";import"./step-BNKaQq0S.js";import"./useZoomAwareAnimation-CpHDTsTc.js";import"./useEffectiveDataKey-C2sXqLJq.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
