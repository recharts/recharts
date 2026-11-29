import{R as e}from"./iframe-3Il-6EKV.js";import{R as i}from"./zIndexSlice-R2GrKf5v.js";import{C as n}from"./ComposedChart-CxhFHeqT.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-6XOmWfCo.js";import{X as s}from"./XAxis-DmILM4Ke.js";import{Y as c}from"./YAxis-DZOjuUN1.js";import{L as d}from"./Line-C5lsXyt_.js";import{R as g}from"./ReferenceLine-CeMui1Is.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DWr6cYN1.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-Dgg6qtSz.js";import"./index-BVF0kXHx.js";import"./index-1nXePcyN.js";import"./RechartsWrapper-s6Vs5Xpk.js";import"./axisSelectors-DCnWkJVk.js";import"./polarAxisSelectors-fwlxABjh.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BAKTnjax.js";import"./index-ci5i4wie.js";import"./index-WxTRzxAc.js";import"./renderedTicksSlice-CNgYWrGR.js";import"./index-COioUcWp.js";import"./fillDefinitions-DSzXNzWY.js";import"./CartesianChart-DX5gv-no.js";import"./chartDataContext-CqchZXTT.js";import"./CategoricalChart-DYbGd5bt.js";import"./CartesianAxis-D5Q1qJ6n.js";import"./Layer-Dxbn270H.js";import"./Text-DypPSdGW.js";import"./ZIndexLayer-DbqtyGyr.js";import"./Label-BleBNECW.js";import"./types-BeYmPwAQ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-DfVwrxvI.js";import"./Curve-BCv1reWL.js";import"./step-DGQmTggn.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-Ys591qFx.js";import"./ActivePoints-CsIXbrkR.js";import"./Dot-BiGnivZU.js";import"./activeStyles-CnXixr5S.js";import"./useAnimationId-C9nBTiBH.js";import"./Symbols-BEmpWtmF.js";import"./symbol-jiS3uqEh.js";import"./ErrorBarContext-DOK4A7u1.js";import"./SetGraphicalItem-B3UvekQK.js";import"./ActiveShapeUtils-DMxtnaFo.js";import"./useEffectiveDataKey-C0cx-fvf.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
