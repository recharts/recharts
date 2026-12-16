import{R as e}from"./iframe-By8qh7SO.js";import{R as i}from"./zIndexSlice-DYvehdKD.js";import{C as n}from"./ComposedChart-Bi8FXjYO.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-citnZ2BZ.js";import{X as s}from"./XAxis-DZAssLIi.js";import{Y as c}from"./YAxis-DxBcd82g.js";import{L as d}from"./Line-BKRhNG7B.js";import{R as g}from"./ReferenceLine-zTTU432z.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D-r7glpV.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DS5_RH6Z.js";import"./index-ClituBb1.js";import"./index-CDaF1yq8.js";import"./RechartsWrapper-8JRUcZyg.js";import"./axisSelectors-CLyUm9e_.js";import"./polarAxisSelectors-BRNAWC_f.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-u_bsmvqB.js";import"./index-BfRBpH0q.js";import"./renderedTicksSlice-C273z-X2.js";import"./index-DZnZyv4Y.js";import"./fillDefinitions-CiWN9NlX.js";import"./CartesianChart-CglVpfIB.js";import"./chartDataContext-krev5TFL.js";import"./CategoricalChart-D2js4yPE.js";import"./CartesianAxis-C6uXpSOO.js";import"./tags-1ets24TJ.js";import"./Layer-UZpy6dgC.js";import"./Text-D4HAjz3F.js";import"./ZIndexLayer-D6r_EaQ4.js";import"./Label-D57gUSEZ.js";import"./types-Bht9R2B7.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-Duh4fGTO.js";import"./dataEntryStyles-C2Od05qo.js";import"./Curve-CcnOEgUr.js";import"./step-7DsiQhcv.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Did7KwJ3.js";import"./ActivePoints-CTsNPQMA.js";import"./Dot--Looyrtl.js";import"./Symbols-Xee4xetd.js";import"./symbol-DaUgGUZM.js";import"./activeStyles-Co4xid9S.js";import"./ErrorBarContext-Cg0GPlln.js";import"./SetGraphicalItem-D9iXrNQj.js";import"./ActiveShapeUtils-BzamCSKz.js";import"./useEffectiveDataKey-BD_ET-sv.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
