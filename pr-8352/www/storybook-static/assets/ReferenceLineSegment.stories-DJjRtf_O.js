import{R as e}from"./iframe-BteyQLLi.js";import{R as i}from"./zIndexSlice-KkKnL4AF.js";import{C as n}from"./ComposedChart-BQLPms4-.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-CWOwK34P.js";import{X as s}from"./XAxis-CcICTY-P.js";import{Y as c}from"./YAxis-DCTgviED.js";import{L as d}from"./Line-B13rlBzo.js";import{R as g}from"./ReferenceLine-RPDboLZa.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CbVM120X.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-BC0Iet69.js";import"./index-NV8ISt1_.js";import"./index-CU3k8B4e.js";import"./RechartsWrapper-BCVUJ1Ld.js";import"./axisSelectors-tZD1Fyiq.js";import"./polarAxisSelectors-B3E7nJYn.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CnlF9MPc.js";import"./index-D9Ez1F5t.js";import"./index-BNQl_BkX.js";import"./renderedTicksSlice-Ct3kA9Qg.js";import"./index-YGGrwK1E.js";import"./fillDefinitions-CIZnlsdk.js";import"./CartesianChart-DYNP8xwX.js";import"./chartDataContext-CSE6SNDv.js";import"./CategoricalChart-DfH_srEx.js";import"./CartesianAxis-Bv-19Z8H.js";import"./Layer-DXDxu31H.js";import"./Text-iIQ8Wuz4.js";import"./ZIndexLayer-Bn2Wo9Nw.js";import"./Label-5uPbcXt-.js";import"./types-By-Hwpik.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-BaDWOdjl.js";import"./Curve-CowvgeZo.js";import"./step-DUam-rx5.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-BLtxkzVI.js";import"./ActivePoints-DaztyPz_.js";import"./Dot-C2HTeGKo.js";import"./activeStyles-wYrn7Ry-.js";import"./useAnimationId-dPNz-GFJ.js";import"./Symbols-B46MYTU-.js";import"./symbol-jJ_GinOz.js";import"./ErrorBarContext-BHAo7Qxr.js";import"./SetGraphicalItem-FW-A9RqM.js";import"./ActiveShapeUtils-CH6Io4qj.js";import"./useEffectiveDataKey-clWi7gnw.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
