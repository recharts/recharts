import{R as e}from"./iframe-SI6OK17z.js";import{R as i}from"./zIndexSlice-C5vO6j7h.js";import{C as n}from"./ComposedChart-Dh4URUYs.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-CBbFGvgC.js";import{X as s}from"./XAxis-CdUkcYh_.js";import{Y as c}from"./YAxis-B7AoDd9I.js";import{L as d}from"./Line-BvFQIKYs.js";import{R as g}from"./ReferenceLine-C4zPwo_Y.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D8EImc53.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-bLurMUnR.js";import"./index-CiIRfRMm.js";import"./index-BPcUfEAH.js";import"./RechartsWrapper-DyLoLkfd.js";import"./axisSelectors-CIVBtSZt.js";import"./polarAxisSelectors-H3IMkFGw.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BQh87tu9.js";import"./index-B-4tcktX.js";import"./renderedTicksSlice-DBuKAXq9.js";import"./index-BeOmOFAh.js";import"./fillDefinitions-xqiiluf-.js";import"./CartesianChart-BWzL4vE_.js";import"./chartDataContext-D6zySURf.js";import"./CategoricalChart-BXfDzHRb.js";import"./CartesianAxis-DGXUXju5.js";import"./tags-1ets24TJ.js";import"./Layer-Gn-BqzN7.js";import"./Text-DUndA7Po.js";import"./ZIndexLayer-Mu3s3HEA.js";import"./Label-BSn6NbXE.js";import"./types-Dyn2Ojds.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-BaSHQYX3.js";import"./Curve-BUSq0uu9.js";import"./step-fBauRzRr.js";import"./path-BBMZd4YL.js";import"./useAnimationId-D_Ffhzqi.js";import"./dataEntryStyles-BDr1e9Zn.js";import"./ActivePoints-PXyogok9.js";import"./Dot-DNEbivSp.js";import"./activeStyles-Dyt8fYor.js";import"./Symbols-BUmrLwIz.js";import"./symbol-BKoYMP0P.js";import"./ErrorBarContext-C6YvrWrX.js";import"./SetGraphicalItem-Bba5jOSH.js";import"./ActiveShapeUtils-BOGsmKiY.js";import"./useEffectiveDataKey-BgpsuqhJ.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
