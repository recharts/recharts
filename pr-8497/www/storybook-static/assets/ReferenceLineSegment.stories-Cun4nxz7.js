import{R as e}from"./iframe-9dimDRbs.js";import{R as i}from"./zIndexSlice-CA52WGCM.js";import{C as n}from"./ComposedChart-CdArQhYe.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-BKi82UfR.js";import{X as s}from"./XAxis-DChM2wxA.js";import{Y as c}from"./YAxis-DlR-IBRz.js";import{L as d}from"./Line-BjLqTFS3.js";import{R as g}from"./ReferenceLine-DwIzss9C.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BZQcNEp_.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-WucTIvFS.js";import"./index-DqxT69DU.js";import"./index-BWZU5y1p.js";import"./RechartsWrapper-PIHj1eKH.js";import"./axisSelectors-Dv_RMi7D.js";import"./polarAxisSelectors-CUOHaukS.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DDnCjfm7.js";import"./index-JH9eFS48.js";import"./index-B8BKS_R7.js";import"./renderedTicksSlice-DynDjm_6.js";import"./index-VIR2RY1v.js";import"./fillDefinitions-22Eepq5d.js";import"./CartesianChart-BaVZPph9.js";import"./chartDataContext-D37zcvdO.js";import"./CategoricalChart-9WF0woqc.js";import"./CartesianAxis-Dex3VUHs.js";import"./Layer-CGb1Oe4R.js";import"./Text-BApyLlaL.js";import"./ZIndexLayer-3W01pfce.js";import"./Label-S0vx2FEe.js";import"./types-Bs-PbNKN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-DtkCC_Rq.js";import"./Curve-DXztL6Hy.js";import"./step-BNKJ9g7I.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-q8aUBeoU.js";import"./dataEntryStyles-B-kQefHO.js";import"./ActivePoints-B2mRqbFZ.js";import"./Dot-DjctHpkj.js";import"./activeStyles-C35eZFll.js";import"./useAnimationId-CzFlcZg8.js";import"./Symbols-DyHYLF0v.js";import"./symbol-Ct_kXecO.js";import"./ErrorBarContext-mNLdTt0r.js";import"./SetGraphicalItem-DWzlLDtC.js";import"./ActiveShapeUtils-D1I1WOfB.js";import"./useEffectiveDataKey-DgH2wrFm.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
