import{R as e}from"./iframe-BlHu0135.js";import{R as i}from"./zIndexSlice-Ba7c4Jns.js";import{C as n}from"./ComposedChart-CQwy0_uY.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-CXNPXXK4.js";import{X as s}from"./XAxis-CtgRa_N1.js";import{Y as c}from"./YAxis-BIr4mGJg.js";import{L as d}from"./Line-CwEmGhsH.js";import{R as g}from"./ReferenceLine-CO3NZIAr.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BcSnRbuN.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Cd4WipSG.js";import"./index-B_EQXDUV.js";import"./index-D2_ZpcBo.js";import"./RechartsWrapper-DGBuxDy9.js";import"./axisSelectors-BiwRCxwi.js";import"./polarAxisSelectors-DLbI0tRJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BwuF3ZRU.js";import"./index-xsBDTeCC.js";import"./index-CvqWRl12.js";import"./renderedTicksSlice-3HoBmwSM.js";import"./index-CpLZTgc0.js";import"./fillDefinitions-WuD73wxd.js";import"./CartesianChart-QrXcP8to.js";import"./chartDataContext-BYvMVvdd.js";import"./CategoricalChart-Cj92lbCL.js";import"./CartesianAxis-0lBN6yqE.js";import"./Layer-DWT2iXSu.js";import"./Text-Bn1JWf1L.js";import"./ZIndexLayer-BlmC74IV.js";import"./Label-CsKC_4BR.js";import"./types-CyQvDS7-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-uJ0dg6xN.js";import"./Curve-DVvh-IP3.js";import"./step-Bqp0A582.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-Bsw6Ylea.js";import"./useAnimationId-bf63GnmC.js";import"./dataEntryStyles-C6m59olP.js";import"./ActivePoints-ChaJYnJ0.js";import"./Dot-CmrpLDc5.js";import"./activeStyles-DItxUczd.js";import"./Symbols-DO0q3A5g.js";import"./symbol-BqQaDb1S.js";import"./ErrorBarContext-C9vIjqS1.js";import"./SetGraphicalItem-BSa8lGUR.js";import"./ActiveShapeUtils-CuinnI7K.js";import"./useEffectiveDataKey-CKHowKCW.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
