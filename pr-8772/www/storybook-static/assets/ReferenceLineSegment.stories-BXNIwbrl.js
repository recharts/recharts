import{R as e}from"./iframe-BAEdY-UB.js";import{R as i}from"./zIndexSlice-CEDOkPPZ.js";import{C as n}from"./ComposedChart-DNmsZsI_.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-Bb8dhJsW.js";import{X as s}from"./XAxis-C9ZwEMKN.js";import{Y as c}from"./YAxis-DX4pgh1O.js";import{L as d}from"./Line-CKDlEIDS.js";import{R as g}from"./ReferenceLine-CuIIboab.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-20xA80er.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-I56mrx0Y.js";import"./index-C-VClllc.js";import"./index-Dkxh3UPc.js";import"./RechartsWrapper-B28CHJLe.js";import"./axisSelectors-CbO8QMxl.js";import"./polarAxisSelectors-BzYcvrR9.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DK2LWjxp.js";import"./index-DCFln26a.js";import"./renderedTicksSlice-DsHYbH00.js";import"./index-DFgTYTsf.js";import"./fillDefinitions-_YsnRtdK.js";import"./CartesianChart-DuCkXIFL.js";import"./chartDataContext-BX2fpsZF.js";import"./CategoricalChart-1APGZb1y.js";import"./CartesianAxis-CobFRwgc.js";import"./tags-1ets24TJ.js";import"./Layer-VosZ5swt.js";import"./Text-uykBUvNg.js";import"./ZIndexLayer-bmBFPXSo.js";import"./Label-GMmpwBsH.js";import"./types-IWSV7bPH.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-D5VS5N5T.js";import"./step-CN2FWmKv.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-CkEfY7eA.js";import"./useAnimationId-Dc2-r9ta.js";import"./dataEntryStyles-C4CCoXBA.js";import"./ActivePoints-Cau1NRfm.js";import"./Dot-Bw2xpxIB.js";import"./Symbols-BR_p2Zmb.js";import"./symbol-8u8v2_wE.js";import"./activeStyles-DMH_0hNp.js";import"./ErrorBarContext-o8ks4Ty_.js";import"./SetGraphicalItem-Dg7NWyxH.js";import"./useIsDotOffScreen-BE-p09pM.js";import"./ActiveShapeUtils-W58So4Bm.js";import"./useEffectiveDataKey-C0A5jIIW.js";import"./CartesianScaleHelper-C9Oze4oB.js";const fe={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},he=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,he as __namedExportsOrder,fe as default};
