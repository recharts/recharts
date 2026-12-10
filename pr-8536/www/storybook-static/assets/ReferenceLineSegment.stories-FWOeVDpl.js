import{R as e}from"./iframe-DdNTVySf.js";import{R as i}from"./zIndexSlice-B75EmlFU.js";import{C as n}from"./ComposedChart-DABe_sxy.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-C53sZhb4.js";import{X as s}from"./XAxis-CC_E6ZTb.js";import{Y as c}from"./YAxis-CCONlRzD.js";import{L as d}from"./Line-BwH9dXWz.js";import{R as g}from"./ReferenceLine-B5St0wv_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BWh86op4.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-vaxQUMJJ.js";import"./index-BZt-x17V.js";import"./index-ChwFoEmJ.js";import"./RechartsWrapper-DDcnYx5T.js";import"./axisSelectors-DWS6TQ7j.js";import"./polarAxisSelectors-nyF1VozD.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DnapfXhe.js";import"./index-Bg9H7kj0.js";import"./renderedTicksSlice-BCUQiGlZ.js";import"./index-or_NA0NR.js";import"./fillDefinitions-Cqc1Y-sB.js";import"./CartesianChart-B7LcaA2Z.js";import"./chartDataContext-DHAEZ5am.js";import"./CategoricalChart-j-CZBfiB.js";import"./CartesianAxis-YapXOHVW.js";import"./tags-1ets24TJ.js";import"./Layer-CJYG2dm4.js";import"./Text-B4QiGuBt.js";import"./ZIndexLayer-D-YL8Oac.js";import"./Label-dP-Z6EDH.js";import"./types--KO_cG4f.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-BRMccIrf.js";import"./Curve-RGQkZn57.js";import"./step-NhWkRdQk.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CWtjqqtC.js";import"./dataEntryStyles-CWGipcp_.js";import"./ActivePoints-CJiUnYfw.js";import"./Dot-CIIFl6qt.js";import"./activeStyles-Be80dC9R.js";import"./Symbols-DHwQ53Sh.js";import"./symbol-XaAd_tJ6.js";import"./ErrorBarContext-DJ8t2Fpn.js";import"./SetGraphicalItem-BEN8N4-p.js";import"./ActiveShapeUtils-C87CFS_M.js";import"./useEffectiveDataKey-BhwIma1g.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
