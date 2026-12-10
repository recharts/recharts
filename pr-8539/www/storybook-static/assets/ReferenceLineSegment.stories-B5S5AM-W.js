import{R as e}from"./iframe-ldjPnwNq.js";import{R as i}from"./zIndexSlice-CWQVzUn_.js";import{C as n}from"./ComposedChart-Dx5BLwMM.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-BPpO0qE_.js";import{X as s}from"./XAxis-CCF_5ISb.js";import{Y as c}from"./YAxis-v_ILPV-j.js";import{L as d}from"./Line-DMBiomki.js";import{R as g}from"./ReferenceLine-D7asZkV-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DW9HruWU.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DtO8tgaf.js";import"./index-Dh90MEeP.js";import"./index-CnU6H8kL.js";import"./RechartsWrapper-Ba7cQe77.js";import"./axisSelectors-CFI8MmCU.js";import"./polarAxisSelectors-i1qbfnA6.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CxtBWinF.js";import"./index-wfjthjH1.js";import"./renderedTicksSlice-BSRKYl-a.js";import"./index-CBfr3y_q.js";import"./fillDefinitions-Dc0Kj2qs.js";import"./CartesianChart-C7vC4TdO.js";import"./chartDataContext-qoYZSvFz.js";import"./CategoricalChart-BvxC1sVT.js";import"./CartesianAxis-BWC08kmg.js";import"./tags-1ets24TJ.js";import"./Layer-QFGgiNib.js";import"./Text-nxFVkRxN.js";import"./ZIndexLayer-BeBUciP3.js";import"./Label-D8LhKZx9.js";import"./types-BUFIA0AC.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-K_SjO8Yk.js";import"./Curve-CgmxUmQT.js";import"./step-C7IFWB76.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DYwXXcKC.js";import"./dataEntryStyles-c-ww71Vp.js";import"./ActivePoints-DGhu5a-3.js";import"./Dot-j4MArDmQ.js";import"./activeStyles-DbcIcb2v.js";import"./Symbols--cqTL8Yj.js";import"./symbol-CW74eO6a.js";import"./ErrorBarContext-NpFihdG5.js";import"./SetGraphicalItem-DhMgD5cS.js";import"./ActiveShapeUtils--FEi1-7u.js";import"./useEffectiveDataKey-CVhXjqrT.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
