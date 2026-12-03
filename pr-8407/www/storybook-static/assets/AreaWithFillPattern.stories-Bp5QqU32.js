import{R as t}from"./iframe-hdPFbcY-.js";import{R as p}from"./zIndexSlice-Bh5N__tO.js";import{C as m}from"./ComposedChart-CUkqdBZ1.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-CBDA0DvO.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C5uyN-bE.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BDg71OV-.js";import"./index-BIaM1cDm.js";import"./index-CZdupm__.js";import"./RechartsWrapper-BfTNNKhg.js";import"./axisSelectors-6GK3XYV-.js";import"./polarAxisSelectors-UCNXAzys.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Btz_Hf3i.js";import"./index-DP7_Q-Pd.js";import"./index-BWiPjUqd.js";import"./renderedTicksSlice-H9VnonxZ.js";import"./index-CDpE2rpC.js";import"./fillDefinitions-7JvgxEND.js";import"./CartesianChart-Byy-6dng.js";import"./chartDataContext-BI7yjgN3.js";import"./CategoricalChart-RA_tuGMJ.js";import"./getRadiusAndStrokeWidthFromDot-Dky0Pvrl.js";import"./Layer-tHmLPCnL.js";import"./dataEntryStyles-Dfdo-0Al.js";import"./Label-B-AkeMMZ.js";import"./Text-DHa1uW05.js";import"./ZIndexLayer-BZgEGgcy.js";import"./ActivePoints-nzXz7stq.js";import"./Dot-zkRuD7Do.js";import"./types-HAyPB9rN.js";import"./activeStyles-Cugm1cdB.js";import"./useAnimationId-PRDkV3wl.js";import"./Symbols-C_IETYVz.js";import"./symbol-CYDG1pH8.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-Uj7ML84N.js";import"./ActiveShapeUtils-CJjqVPJr.js";import"./Curve-Chzq4-yk.js";import"./step-BLOkCHVt.js";import"./useZoomAwareAnimation-AE2F2wja.js";import"./useEffectiveDataKey-sL1FNxgG.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
