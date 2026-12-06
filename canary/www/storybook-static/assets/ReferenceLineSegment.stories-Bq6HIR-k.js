import{R as e}from"./iframe-BwQOarCv.js";import{R as i}from"./zIndexSlice-Dw5N3AN7.js";import{C as n}from"./ComposedChart-BAROonzf.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-Cn62Wih6.js";import{X as s}from"./XAxis-CevTrBW2.js";import{Y as c}from"./YAxis-BDRhKjcO.js";import{L as d}from"./Line-CPROUJhl.js";import{R as g}from"./ReferenceLine-B7B34hCA.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bx5dLy4a.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Bz3WqsIG.js";import"./index-DZX0PkU2.js";import"./index-CUmGdJzJ.js";import"./RechartsWrapper-ZKGx2Be-.js";import"./axisSelectors-B1g_DgmO.js";import"./polarAxisSelectors-8PpXjLl6.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DkR5cJLM.js";import"./index-CiXu6xax.js";import"./index-D2DVivOI.js";import"./renderedTicksSlice-BTCWNy8m.js";import"./index-Dd2SPGDS.js";import"./fillDefinitions-CCfZQ-Oi.js";import"./CartesianChart-B2nouMak.js";import"./chartDataContext-BQ8bDq42.js";import"./CategoricalChart-BcKoAFGB.js";import"./CartesianAxis-CTh8HA1o.js";import"./Layer-Bfpsqvb2.js";import"./Text-DlYv3p5K.js";import"./ZIndexLayer-jiKm3yDu.js";import"./Label-BgdCedIs.js";import"./types-B8wmtQCx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-CfEuORWj.js";import"./Curve-Bs7t380Q.js";import"./step-B8gwyJaf.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DLvt9NOd.js";import"./dataEntryStyles-BjsaDCbp.js";import"./ActivePoints-BYZyCHCH.js";import"./Dot-zd0Jd3Ei.js";import"./activeStyles-BHTDgQf2.js";import"./useAnimationId-AEwmDJvP.js";import"./Symbols-BOmJ2-in.js";import"./symbol-D7yRlBom.js";import"./ErrorBarContext-i5NFgtoo.js";import"./SetGraphicalItem-CI9CO3TK.js";import"./ActiveShapeUtils-nFRmjEdz.js";import"./useEffectiveDataKey-D-0QygB5.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
