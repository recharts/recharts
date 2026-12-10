import{R as e}from"./iframe-CPhXR0mw.js";import{R as i}from"./zIndexSlice-rrmPFue3.js";import{C as n}from"./ComposedChart-DN4blQWO.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-BkE95qB2.js";import{X as s}from"./XAxis-Cn8-lIES.js";import{Y as c}from"./YAxis-BeN_sqzA.js";import{L as d}from"./Line-TpNhhgSR.js";import{R as g}from"./ReferenceLine-DpIJqudm.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-PtR2TwBj.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Ds-cwI2_.js";import"./index-Bfd3CYZq.js";import"./index-C_K0GKZD.js";import"./RechartsWrapper-3IxUmF7R.js";import"./axisSelectors-Cvxg0ey0.js";import"./polarAxisSelectors-CavfQdJa.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-w2yrw1Ni.js";import"./index-DcJjDuiQ.js";import"./renderedTicksSlice-BM9HVwKV.js";import"./index-BgS-8WLm.js";import"./fillDefinitions-BhEi-l0F.js";import"./CartesianChart-fpdFf-E-.js";import"./chartDataContext-DYZpCZlP.js";import"./CategoricalChart-BeNh1c6R.js";import"./CartesianAxis-ool21JhF.js";import"./tags-1ets24TJ.js";import"./Layer-DSLJUWEE.js";import"./Text-CQw9mgoQ.js";import"./ZIndexLayer-D12AcUij.js";import"./Label-4sZexEiB.js";import"./types-XeRmsAYa.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-DXOefdXB.js";import"./Curve-JsbWhbkE.js";import"./step-CfscYZ0K.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DyCjx2O9.js";import"./dataEntryStyles-Cb6H9GxL.js";import"./ActivePoints-C0OQCkuE.js";import"./Dot-m_uTbIti.js";import"./activeStyles-Beq8xxyD.js";import"./Symbols-BUvSzFEp.js";import"./symbol-IJEQXDdy.js";import"./ErrorBarContext-hB8hoZ_h.js";import"./SetGraphicalItem-BHdQiHmu.js";import"./ActiveShapeUtils-wRoVsyBH.js";import"./useEffectiveDataKey-Dghn6CIU.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,ge as __namedExportsOrder,de as default};
