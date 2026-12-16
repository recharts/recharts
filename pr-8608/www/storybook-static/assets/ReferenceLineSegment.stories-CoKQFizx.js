import{R as e}from"./iframe-B-uF-wJx.js";import{R as i}from"./zIndexSlice-BEpRwGy4.js";import{C as n}from"./ComposedChart-CyGiR2dA.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-DV6Cwjh4.js";import{X as s}from"./XAxis-Cu_Xva_M.js";import{Y as c}from"./YAxis-BtPoWC3U.js";import{L as d}from"./Line-ButQSfv2.js";import{R as g}from"./ReferenceLine-DKY2_ASk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Czughh5j.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BTnKKgoa.js";import"./index-BilgLi2K.js";import"./index-CLxsFS5W.js";import"./RechartsWrapper-DcXV51UA.js";import"./axisSelectors-R98-G32A.js";import"./polarAxisSelectors-BM37Ha8E.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CY0Kt1Ei.js";import"./index-ClD3C6Me.js";import"./renderedTicksSlice-CRcD_9Kk.js";import"./index-BXP4hkV0.js";import"./fillDefinitions-DinXLPXi.js";import"./CartesianChart-DG_VhSij.js";import"./chartDataContext-BSMA2TOA.js";import"./CategoricalChart-D8GbXIGz.js";import"./CartesianAxis-BR8KsJ_m.js";import"./tags-1ets24TJ.js";import"./Layer-gwH-5kN2.js";import"./Text-Dm286XJw.js";import"./ZIndexLayer-D_65TuzC.js";import"./Label-2MAp4-QO.js";import"./types-BkQw3Fdx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-mXuw_oE7.js";import"./Curve-3Sdhq4cl.js";import"./step-DtjYkQof.js";import"./path-BBMZd4YL.js";import"./useAnimationId-0L3ZWOVW.js";import"./dataEntryStyles-BjyICNiQ.js";import"./ActivePoints-DWKC8spC.js";import"./Dot-CQCjlsiE.js";import"./activeStyles-m18c-ocS.js";import"./Symbols-Cxt4iHYR.js";import"./symbol-Bqs9bgPy.js";import"./ErrorBarContext-D6C8IQDU.js";import"./SetGraphicalItem-R4NfKKel.js";import"./ActiveShapeUtils-D0d5oSyD.js";import"./useEffectiveDataKey-B5oGExmp.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
