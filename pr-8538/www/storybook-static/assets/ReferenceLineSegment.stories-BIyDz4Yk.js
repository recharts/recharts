import{R as e}from"./iframe-B3LSQdpQ.js";import{R as i}from"./zIndexSlice-CK00FNt_.js";import{C as n}from"./ComposedChart-BSb2XBCz.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-BhnxtSda.js";import{X as s}from"./XAxis-CWy95tc1.js";import{Y as c}from"./YAxis-CLwwTueh.js";import{L as d}from"./Line-Dn5jxcG3.js";import{R as g}from"./ReferenceLine-Dn2Lbbho.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-dSUr9fDv.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Fp8_sSco.js";import"./index-DL9ZzExH.js";import"./index-BVl9XFz5.js";import"./RechartsWrapper-DtkpZqot.js";import"./axisSelectors-B20kRv58.js";import"./polarAxisSelectors-CJsdd9_1.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DcTR9D5U.js";import"./index-BiUQOF8R.js";import"./renderedTicksSlice-Bu2khvFw.js";import"./index-DsFs3qvB.js";import"./fillDefinitions-BdMykd36.js";import"./CartesianChart-DiRudRrk.js";import"./chartDataContext-sf_rSMMK.js";import"./CategoricalChart-U6sFsHXS.js";import"./CartesianAxis-DtMdGMb8.js";import"./tags-1ets24TJ.js";import"./Layer-CJiz9fOk.js";import"./Text-BJTf-9vI.js";import"./ZIndexLayer-BkJGoYEE.js";import"./Label-De9GLug1.js";import"./types-D-ZaPEur.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-DLwB2XSh.js";import"./Curve-CQBXLcXg.js";import"./step-54LS-tX-.js";import"./path-BBMZd4YL.js";import"./useAnimationId-C7GtEVaV.js";import"./dataEntryStyles-CNcvic2-.js";import"./ActivePoints-DQAL8kxY.js";import"./Dot-Du0mU9It.js";import"./activeStyles-CffjBx2s.js";import"./Symbols-BT6ISPBJ.js";import"./symbol-Ccc2thfI.js";import"./ErrorBarContext-69BeR5xv.js";import"./SetGraphicalItem-CUIy5IUX.js";import"./ActiveShapeUtils-CkiS4m_7.js";import"./useEffectiveDataKey-D5ADmrQN.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
