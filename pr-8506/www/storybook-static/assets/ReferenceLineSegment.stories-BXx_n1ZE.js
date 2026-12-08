import{R as e}from"./iframe-Dg962OOE.js";import{R as i}from"./zIndexSlice-NEUv1nSG.js";import{C as n}from"./ComposedChart-Bux-s6Dg.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-DpMLoSlY.js";import{X as s}from"./XAxis-B4eBpFhr.js";import{Y as c}from"./YAxis-BvoU4DF0.js";import{L as d}from"./Line-DUqg3sDT.js";import{R as g}from"./ReferenceLine-IMbJj5Ch.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dk372i2S.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BNgRbfxm.js";import"./index-DsC_2qE7.js";import"./index-CYxIf5h3.js";import"./RechartsWrapper-h6FxJx0I.js";import"./axisSelectors-DHXsc6dX.js";import"./polarAxisSelectors-BqEi16ba.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BkEah9JZ.js";import"./index-C4iOi5-m.js";import"./index-BgHSLIrK.js";import"./renderedTicksSlice-BSynn5Xr.js";import"./index-CNAJWgRh.js";import"./fillDefinitions-DRAvggfX.js";import"./CartesianChart-CuFCngbl.js";import"./chartDataContext-DLlBwovh.js";import"./CategoricalChart-ZJNf7ers.js";import"./CartesianAxis-eMhrNBLc.js";import"./Layer-CyG9CQx4.js";import"./Text-B_LuojxQ.js";import"./ZIndexLayer-Bzv5NFAf.js";import"./Label-6z6vnijk.js";import"./types-B5Jiho_R.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-ttyw2wX1.js";import"./Curve-ut59z3Ex.js";import"./step-xmw-RAxf.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-B6vsLUn3.js";import"./useAnimationId-B_p9iaPp.js";import"./dataEntryStyles-g17TAK6Z.js";import"./ActivePoints-D3FQucVp.js";import"./Dot-NrzofYqF.js";import"./activeStyles-CNe184qR.js";import"./Symbols-Cu0ntohX.js";import"./symbol-Bqzk9znQ.js";import"./ErrorBarContext-BR_4YG5f.js";import"./SetGraphicalItem-0za3WpfG.js";import"./ActiveShapeUtils-BACljKSu.js";import"./useEffectiveDataKey-kM_jF42p.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
