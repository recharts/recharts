import{R as t}from"./iframe-0HjqKS0h.js";import{R as p}from"./zIndexSlice-BQ_O_RFp.js";import{C as m}from"./ComposedChart-BZ_C8qcL.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-DpHMOYBm.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-JXHKzV3B.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-VxZ48yk8.js";import"./index-DzF81kah.js";import"./index-4sGUrK4U.js";import"./RechartsWrapper-CzPgv8Af.js";import"./axisSelectors-BQDi_nlt.js";import"./polarAxisSelectors-BJakT1U2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BxfhH3Mf.js";import"./index--l-DTrnD.js";import"./index-BOTxGnpf.js";import"./renderedTicksSlice-CuiZab8b.js";import"./index-CPKGKlXX.js";import"./fillDefinitions-CNopHVpq.js";import"./CartesianChart-BCdBlz16.js";import"./chartDataContext-BdttoquR.js";import"./CategoricalChart-D-pVtzT6.js";import"./getRadiusAndStrokeWidthFromDot-iQ7ohJrC.js";import"./Layer-DlCWLBL8.js";import"./dataEntryStyles-B-GBRQrf.js";import"./Label-DJa2TODg.js";import"./Text-ZGCOILcP.js";import"./ZIndexLayer-zhe-uwUK.js";import"./ActivePoints-QJcoyZwE.js";import"./Dot-FRNkTLJ_.js";import"./types-BrIIi7bn.js";import"./activeStyles-Cwl1MzXv.js";import"./useAnimationId-CF__9mLW.js";import"./Symbols-BLnjTlNm.js";import"./symbol-K5Zdsukl.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BpSORNfa.js";import"./ActiveShapeUtils-DNOOZcRR.js";import"./Curve-Bkh1c3J3.js";import"./step-Bxn-Y1yq.js";import"./useZoomAwareAnimation-RqSGrh4F.js";import"./useEffectiveDataKey-Ctim1ENV.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
