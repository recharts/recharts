import{R as e}from"./iframe-DffnPN3Y.js";import{R as i}from"./zIndexSlice-CTQkZ4x2.js";import{C as n}from"./ComposedChart-cR0gi9jf.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-2cWxrIOn.js";import{X as s}from"./XAxis-DgsY0-yi.js";import{Y as c}from"./YAxis-Chb7mDZK.js";import{L as d}from"./Line-CJitxU0a.js";import{R as g}from"./ReferenceLine-jgpoUHmd.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DdfH7rS-.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CZeOgQH8.js";import"./index-BCm3qEyW.js";import"./index-BiZDg734.js";import"./RechartsWrapper-CRmi6z0E.js";import"./axisSelectors-DIwkjS3z.js";import"./polarAxisSelectors-BzMdEak7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-EOlUdbTj.js";import"./index-DVyYvEbO.js";import"./renderedTicksSlice-62UAK5Aj.js";import"./index-B-X_Xmgq.js";import"./fillDefinitions-CwIxYpIg.js";import"./CartesianChart-C8SZSQlc.js";import"./chartDataContext-ByoFagNN.js";import"./CategoricalChart-D3gIGPw5.js";import"./CartesianAxis-BKY-RN-p.js";import"./tags-1ets24TJ.js";import"./Layer-BRoSoKk9.js";import"./Text-Bk10xAvL.js";import"./ZIndexLayer-Bzdo0YUk.js";import"./Label-BzxYTUUg.js";import"./types-DzOVUO01.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-BBxGKqX_.js";import"./Curve-CSo0a3cp.js";import"./step-ppff7pcR.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BxQV5ics.js";import"./dataEntryStyles-BU0pUtjF.js";import"./ActivePoints-D7578Yo6.js";import"./Dot-CX9F2hrN.js";import"./activeStyles-COT7ew1Y.js";import"./Symbols-BiSPIcZw.js";import"./symbol-7kuHq0TL.js";import"./ErrorBarContext-BCO1Yl4v.js";import"./SetGraphicalItem-CC0g6F2E.js";import"./ActiveShapeUtils-B_mOi1mX.js";import"./useEffectiveDataKey-DdZqu43M.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
