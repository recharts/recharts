import{R as e}from"./iframe-Bk2FBlBy.js";import{R as i}from"./zIndexSlice-tCGZcXQA.js";import{C as n}from"./ComposedChart-BU6isc7_.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-DjibNOU9.js";import{X as s}from"./XAxis-ClGWNf0X.js";import{Y as c}from"./YAxis-CrBTz1cM.js";import{L as d}from"./Line-DWi00_Ou.js";import{R as g}from"./ReferenceLine-DiwXdDe9.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DFh6EgsU.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-DAEps62D.js";import"./index-Brn0fDV-.js";import"./index-Dl6OZ8wd.js";import"./RechartsWrapper-DQKq1xY_.js";import"./axisSelectors-DBBdI7-R.js";import"./polarAxisSelectors-GfAITIDl.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-vbCcIHW7.js";import"./index-DC5iq4Ck.js";import"./index-Dhu7JZ85.js";import"./renderedTicksSlice-C71eb6yW.js";import"./index-BoS9pkYc.js";import"./fillDefinitions-BIvmW3H-.js";import"./CartesianChart-B7YMzi3b.js";import"./chartDataContext-B2uQtcqR.js";import"./CategoricalChart-D1qGgNKu.js";import"./CartesianAxis-B5eioDlB.js";import"./Layer-ENrpujxh.js";import"./Text-CvXm66kV.js";import"./ZIndexLayer-wWIZ3VAd.js";import"./Label-DfN9jVPU.js";import"./types-D1nXLJSd.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-DUpnWkkr.js";import"./Curve-BzoFAxw2.js";import"./step-DfX3Ea8K.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-BtlvDkz2.js";import"./ActivePoints-AMOp_uLg.js";import"./Dot-C1VC8vBE.js";import"./activeStyles-DZGUfmOO.js";import"./useAnimationId-C3bFKbx1.js";import"./Symbols-CxWsvbir.js";import"./symbol-D9wHgR8M.js";import"./ErrorBarContext-O05jMPK8.js";import"./SetGraphicalItem-DBfhrUx9.js";import"./ActiveShapeUtils-BTzHk83r.js";import"./useEffectiveDataKey-B6FamOhR.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
