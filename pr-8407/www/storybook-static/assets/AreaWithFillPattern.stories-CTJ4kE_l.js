import{R as t}from"./iframe-r--bDPJ2.js";import{R as p}from"./zIndexSlice-B3ObGt2H.js";import{C as m}from"./ComposedChart-Cw81qeWK.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-BC11I07r.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BxcP_ky4.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CGCMMJxh.js";import"./index-Bp5Qp2ML.js";import"./index-DtsV3PRW.js";import"./RechartsWrapper-CRJ2A0Sp.js";import"./axisSelectors-YQqJNKaN.js";import"./polarAxisSelectors-CMlwLlPo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Piu_jCyK.js";import"./index-BWu0RBmb.js";import"./index-Bu5Lw8A9.js";import"./renderedTicksSlice-DIWC58ia.js";import"./index-BZulcp9X.js";import"./fillDefinitions-5yyCAOjU.js";import"./CartesianChart-BBVeq3T6.js";import"./chartDataContext-b821UKde.js";import"./CategoricalChart-DhuCZcJ7.js";import"./getRadiusAndStrokeWidthFromDot-B8siwge8.js";import"./Layer-DfuWr1iD.js";import"./dataEntryStyles-3ko2a2x7.js";import"./Label-Ar-4jN84.js";import"./Text-B2uogxMW.js";import"./ZIndexLayer-BwPsiDqz.js";import"./ActivePoints-O32Qcm1_.js";import"./Dot-C9p2lR3z.js";import"./types-IWjbOrOV.js";import"./activeStyles-sXci804n.js";import"./useAnimationId-DjxDXZV3.js";import"./Symbols-DCUMNzSW.js";import"./symbol-BCNj-S4D.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-C-dzTAS1.js";import"./ActiveShapeUtils-CmzttNgz.js";import"./Curve-D4Rf30fJ.js";import"./step-DtpMbXeB.js";import"./useZoomAwareAnimation-DZl4BTPF.js";import"./useEffectiveDataKey-BuGj1WyN.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
