import{R as e}from"./iframe-BaA2FupK.js";import{R as i}from"./zIndexSlice-DFW9wZdN.js";import{C as n}from"./ComposedChart-4_kDdSiP.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-B1hNuoQB.js";import{X as s}from"./XAxis-DAFSsu6t.js";import{Y as c}from"./YAxis-DueCeiO_.js";import{L as d}from"./Line-CoDtEm6w.js";import{R as g}from"./ReferenceLine-BDbB-49Y.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Br9SzO8s.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-vk41_pqK.js";import"./index-C5m5WUYy.js";import"./index-wEVPaW7w.js";import"./RechartsWrapper-CBOmlCj0.js";import"./axisSelectors-CpsmAs32.js";import"./polarAxisSelectors-Bzrw5b0j.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DScyeDu9.js";import"./index-uBS_Q0kk.js";import"./renderedTicksSlice-BknCt-Ax.js";import"./index-Dkddm-QP.js";import"./fillDefinitions-C5NqRV6j.js";import"./CartesianChart-D0QrgsVw.js";import"./chartDataContext-CzgUVSkE.js";import"./CategoricalChart-DIA5g-2r.js";import"./CartesianAxis-B3VJkySj.js";import"./tags-1ets24TJ.js";import"./Layer-DsDnaKyG.js";import"./Text-CXgQZN2q.js";import"./ZIndexLayer-ZK5mLpvj.js";import"./Label-BrXTZ7Qb.js";import"./types-gQkfoTHd.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-OpBIzzP8.js";import"./dataEntryStyles-CZW_NQy8.js";import"./Curve-BsMtwODb.js";import"./step-P4z05qCj.js";import"./path-BBMZd4YL.js";import"./useAnimationId-yw1u17DC.js";import"./ActivePoints-Cgc-frtj.js";import"./Dot-38d8GUbM.js";import"./Symbols-C0QzHDmk.js";import"./symbol-DFAU0D8w.js";import"./activeStyles-DEWqSi5Y.js";import"./ErrorBarContext-C7q-9zFF.js";import"./SetGraphicalItem-CzyDFyev.js";import"./ActiveShapeUtils-CN8ZQRCi.js";import"./useEffectiveDataKey-CCJgg9tu.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
