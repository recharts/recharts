import{R as e}from"./iframe-BWevS_TS.js";import{R as i}from"./zIndexSlice-DG8K53HJ.js";import{C as n}from"./ComposedChart-Bc1aOZtZ.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-DRjNiGQC.js";import{X as s}from"./XAxis-Cdt1K1s0.js";import{Y as c}from"./YAxis-CECXExmK.js";import{L as d}from"./Line-Ctgg01pm.js";import{R as g}from"./ReferenceLine-lCBwbmQt.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BPdx5XS0.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-pXEDhFJ4.js";import"./index-Crgmincx.js";import"./index-BmkroOeY.js";import"./RechartsWrapper-D1ytBsdG.js";import"./axisSelectors-D8B5ult-.js";import"./polarAxisSelectors-B8CbKkkI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-mFe1MuNo.js";import"./index-CIzUMCg5.js";import"./renderedTicksSlice-OiutOfMP.js";import"./index-C7741B9s.js";import"./fillDefinitions-DNSYyZx_.js";import"./CartesianChart-C3Ixkxoa.js";import"./chartDataContext-BgMqUNJw.js";import"./CategoricalChart-CXfN0p8Q.js";import"./CartesianAxis-85TXM9Ef.js";import"./tags-1ets24TJ.js";import"./Layer-1eodbSP9.js";import"./Text-bBLBVtCi.js";import"./ZIndexLayer-DuGq1c5M.js";import"./Label-vyM9HoKP.js";import"./types-B6ki1BYM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-B5koWCJZ.js";import"./Curve-02k30vdm.js";import"./step-BtHg_Zm_.js";import"./path-BBMZd4YL.js";import"./useAnimationId-kJe4Q-Qc.js";import"./dataEntryStyles-Da-oL8hN.js";import"./ActivePoints-BbX7xMR9.js";import"./Dot-2S3QW1nT.js";import"./activeStyles-BG5QYXNK.js";import"./Symbols-Bf8aFiWX.js";import"./symbol-Cb1CAbb7.js";import"./ErrorBarContext-CnDhT8Gs.js";import"./SetGraphicalItem-z1Bsj6eT.js";import"./ActiveShapeUtils-DnUjUbfs.js";import"./useEffectiveDataKey-Bh6VsBT0.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
