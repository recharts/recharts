import{R as e}from"./iframe-BruR2BgF.js";import{R as i}from"./zIndexSlice-CA0LK5r9.js";import{C as n}from"./ComposedChart-TD0y7I5L.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-DBgQeAzi.js";import{X as s}from"./XAxis-CRUoSPej.js";import{Y as c}from"./YAxis-t7Ww8OTd.js";import{L as d}from"./Line-DcwZEGeT.js";import{R as g}from"./ReferenceLine-BDq05fiI.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BGosBEfX.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DVAGts0s.js";import"./index-Ce_PpaE8.js";import"./index-DePYXkMI.js";import"./RechartsWrapper-B_RWZrDZ.js";import"./axisSelectors-DMdyIrfX.js";import"./polarAxisSelectors-CoYJaVSJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CX1CxPEL.js";import"./index-BFx3_oUP.js";import"./renderedTicksSlice-B7ZYm1TE.js";import"./index-BlQmulsN.js";import"./fillDefinitions-DlUTN5c2.js";import"./CartesianChart-DJHvKHNH.js";import"./chartDataContext-BK_q-vYN.js";import"./CategoricalChart-DohTEfAs.js";import"./CartesianAxis-Bt7RD8NX.js";import"./tags-1ets24TJ.js";import"./Layer-b0mqLnmf.js";import"./Text-D7WJ7Kp4.js";import"./ZIndexLayer-CaMqKB78.js";import"./Label-BK7bFza8.js";import"./types-Dmepnu-W.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-BS9OTozv.js";import"./Curve-hQKGDZMF.js";import"./step-D6_bt8St.js";import"./path-BBMZd4YL.js";import"./useAnimationId-yakYE91a.js";import"./dataEntryStyles-C9Y2gEcv.js";import"./ActivePoints-DRTs5a8i.js";import"./Dot-BPQjfr43.js";import"./activeStyles-BjtuPLPI.js";import"./Symbols-CSLdT_F5.js";import"./symbol-DdFwJHM5.js";import"./ErrorBarContext-CTTr5Lzm.js";import"./SetGraphicalItem-_Odk-GXd.js";import"./ActiveShapeUtils-Du7CRunc.js";import"./useEffectiveDataKey-CZ_ZhXpt.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
