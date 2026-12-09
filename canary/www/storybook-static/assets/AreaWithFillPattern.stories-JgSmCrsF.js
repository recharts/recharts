import{R as t}from"./iframe-QTBnpnD-.js";import{R as p}from"./zIndexSlice-J8dZteWZ.js";import{C as m}from"./ComposedChart-CbVPIQmN.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-99fCV4xL.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DqPTBhsP.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-hXmM-T6B.js";import"./index-CZJnvayc.js";import"./index-Cz169N7N.js";import"./RechartsWrapper-EfA_r3ZY.js";import"./axisSelectors-BLe7uPz-.js";import"./polarAxisSelectors-Cc1fddMM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Cus9SOef.js";import"./index-DO108U9B.js";import"./renderedTicksSlice-qw8_KmfX.js";import"./index-o1YSf-ed.js";import"./fillDefinitions-mLSplzgz.js";import"./CartesianChart-CLWVy31G.js";import"./chartDataContext-CPQTrIoT.js";import"./CategoricalChart-DDPgnD60.js";import"./getRadiusAndStrokeWidthFromDot-BlP0oiFc.js";import"./Layer-Zs4nzhs8.js";import"./dataEntryStyles-7AZ3-qUO.js";import"./Label-CKFxPOUD.js";import"./Text-DJ1qTUyL.js";import"./ZIndexLayer-ixIDrLJx.js";import"./ActivePoints-BHiv3JCb.js";import"./Dot-DUWTjpCB.js";import"./types-BnFewUmA.js";import"./activeStyles-CFD6ip_x.js";import"./useAnimationId-D4LFcsyy.js";import"./Symbols-puAydr8_.js";import"./symbol-D9kME-g2.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CUQRvlSv.js";import"./ActiveShapeUtils-DRoxSitr.js";import"./Curve-CYyb0vHh.js";import"./step-DhyKMUA2.js";import"./useEffectiveDataKey-kM5wa7Ed.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
