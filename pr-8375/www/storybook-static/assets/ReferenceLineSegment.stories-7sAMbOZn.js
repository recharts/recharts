import{R as e}from"./iframe-CQuaaQSv.js";import{R as i}from"./zIndexSlice-C5I-uEoH.js";import{C as n}from"./ComposedChart-DWVs4jV5.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-_5Dm3xch.js";import{X as s}from"./XAxis-BuuOQkq9.js";import{Y as c}from"./YAxis-wxb4Z8tl.js";import{L as d}from"./Line-B5IsELgn.js";import{R as g}from"./ReferenceLine-CMCUpTvK.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dprj5PkH.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-pvC8BMuV.js";import"./index-Bem2MteB.js";import"./index-Cwr4otIo.js";import"./RechartsWrapper-Dwz3ECS1.js";import"./axisSelectors-BJIIFl54.js";import"./polarAxisSelectors-CGtyaYM2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BbHLbzU6.js";import"./index-CzxOIivO.js";import"./index-DUk2H0h2.js";import"./renderedTicksSlice-wbpwCAkG.js";import"./index-ShFesvcg.js";import"./fillDefinitions-DBX3Yw5f.js";import"./CartesianChart-DjBIsyA2.js";import"./chartDataContext-jpYIoNkJ.js";import"./CategoricalChart-DhRBBf0O.js";import"./CartesianAxis-D9yAbVjh.js";import"./Layer-GLRo6Owp.js";import"./Text-C8B-NUiD.js";import"./ZIndexLayer-eVgYGXZX.js";import"./Label-C3fvmerU.js";import"./types-owfhHpOI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-CO3CkPcv.js";import"./Curve-DfIS4ImX.js";import"./step-FQ1TZDPI.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-7qGZkiyF.js";import"./dataEntryStyles-CCzpohsb.js";import"./ActivePoints-Buh4mopN.js";import"./Dot-DXg1Zydw.js";import"./activeStyles-Bu2Fpkow.js";import"./useAnimationId-CVfQoKGE.js";import"./Symbols-CIeAZCS1.js";import"./symbol-ML8ApK38.js";import"./ErrorBarContext-CfiGMsix.js";import"./SetGraphicalItem-C7m07YTX.js";import"./ActiveShapeUtils-Cy83hYLz.js";import"./useEffectiveDataKey-D3qaHpoL.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
