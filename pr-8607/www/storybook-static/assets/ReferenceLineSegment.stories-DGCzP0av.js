import{R as e}from"./iframe-XS4B2g3a.js";import{R as i}from"./zIndexSlice-C4iywRmo.js";import{C as n}from"./ComposedChart-BIMmyGCe.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-CkQ0fwZV.js";import{X as s}from"./XAxis-DI5iCR6E.js";import{Y as c}from"./YAxis-CehL9gsc.js";import{L as d}from"./Line-BAts3yfj.js";import{R as g}from"./ReferenceLine-Bp8o0P2O.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cd_RTWlE.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-D_-egrGa.js";import"./index-Y9Rhs6rh.js";import"./index-BtgSxlWd.js";import"./RechartsWrapper-ZyHaY6GT.js";import"./axisSelectors-Bdp0vA1p.js";import"./polarAxisSelectors-bpLVCk5r.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-8c5WlgpL.js";import"./index-h2bMB0Xn.js";import"./renderedTicksSlice-B7bzkb46.js";import"./index-iJW0u1vq.js";import"./fillDefinitions-BCkgSkxb.js";import"./CartesianChart-CziFnfJ6.js";import"./chartDataContext-wKuF9BEO.js";import"./CategoricalChart-CMqVDopo.js";import"./CartesianAxis-yib7gb_K.js";import"./tags-1ets24TJ.js";import"./Layer-lpzpwqMR.js";import"./Text-Jqds_VhH.js";import"./ZIndexLayer-CQ-T75kk.js";import"./Label-eY9KIBG0.js";import"./types-C0SV9NMN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-oQYfiLsA.js";import"./dataEntryStyles-NTIbzpIj.js";import"./Curve-CxtfRtNX.js";import"./step-BHLmQqSW.js";import"./path-BBMZd4YL.js";import"./useAnimationId-SPTr1Zip.js";import"./ActivePoints-CuCk68SB.js";import"./Dot-Ci2IfaZW.js";import"./Symbols-BxLDHhHW.js";import"./symbol-IVdEWpxK.js";import"./activeStyles-BEIHVCM-.js";import"./ErrorBarContext-BmcUYtrH.js";import"./SetGraphicalItem-DfwV87hQ.js";import"./ActiveShapeUtils-YfgdNiZD.js";import"./useEffectiveDataKey-GetV5F6X.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
