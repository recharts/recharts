import{R as e}from"./iframe-DW526MEP.js";import{R as i}from"./zIndexSlice-BuXOsYUm.js";import{C as n}from"./ComposedChart-dtXiHfIP.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-CT_c7la5.js";import{X as s}from"./XAxis-BHemFM5W.js";import{Y as c}from"./YAxis-Cp3wBVgi.js";import{L as d}from"./Line-CjXPZObC.js";import{R as g}from"./ReferenceLine-CA00gb-_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DPQx-TT-.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-0De43w1e.js";import"./index-DWPBd3i-.js";import"./index-Cy0wBl3y.js";import"./RechartsWrapper-YBpA41H_.js";import"./axisSelectors-Dbmecuay.js";import"./polarAxisSelectors-CXHM-IUH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CoGO5YnL.js";import"./index-CYYu7S4W.js";import"./index-Dv7npdy9.js";import"./renderedTicksSlice-bwHkRj0d.js";import"./index-CsrZZ_zF.js";import"./fillDefinitions-BFQqTcMD.js";import"./CartesianChart-Djvb03Fq.js";import"./chartDataContext-B4WNEP4W.js";import"./CategoricalChart-CQeJqlfL.js";import"./CartesianAxis-G5TACg_m.js";import"./Layer-CRiwPzwz.js";import"./Text-CoYT9cqG.js";import"./ZIndexLayer-8McWmhTy.js";import"./Label-StUx6drn.js";import"./types-Dmrlnlkv.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-BJsWYVNI.js";import"./Curve-OYZ7g0vV.js";import"./step-FMnmXl-r.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-D9s8jrA5.js";import"./dataEntryStyles-BPHk6Qbq.js";import"./ActivePoints-X3E8bzGo.js";import"./Dot-CSd5jRk5.js";import"./activeStyles-DYhY8xvU.js";import"./useAnimationId-BV59BaLP.js";import"./Symbols-Bg34TerX.js";import"./symbol-zCgG2tcX.js";import"./ErrorBarContext-C_KDgTYM.js";import"./SetGraphicalItem-BWxDUOSB.js";import"./ActiveShapeUtils-DGSU0Jes.js";import"./useEffectiveDataKey-BLLfRAuF.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <Line dataKey="uv" />
          <ReferenceLine segment={[{
          x: 'Page A',
          y: 0
        }, {
          x: 'Page E',
          y: 1500
        }]} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,fe as __namedExportsOrder,ge as default};
