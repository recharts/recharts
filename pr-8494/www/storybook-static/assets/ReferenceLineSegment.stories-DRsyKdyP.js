import{R as e}from"./iframe-DhLkIINr.js";import{R as i}from"./zIndexSlice-CRW6kUDG.js";import{C as n}from"./ComposedChart-CWjKNkwz.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-Cb4hQl_w.js";import{X as s}from"./XAxis-Bhn70JOW.js";import{Y as c}from"./YAxis-CfoZdO_m.js";import{L as d}from"./Line-DFR4I82e.js";import{R as g}from"./ReferenceLine-C7CD9maC.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CjZjtw0M.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-EWBb2bDZ.js";import"./index-BE7rigoo.js";import"./index-BkAlU_WQ.js";import"./RechartsWrapper-zCb-Z1Mr.js";import"./axisSelectors-DU5b2af2.js";import"./polarAxisSelectors-B1ukqLQV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DwIlL0zZ.js";import"./index-Cuwgaq-N.js";import"./index-CAYdN67n.js";import"./renderedTicksSlice-BhMguaYi.js";import"./index-D7D7vWUP.js";import"./fillDefinitions-BxXPVjVn.js";import"./CartesianChart-DXPM1F2A.js";import"./chartDataContext-BzBv3BD9.js";import"./CategoricalChart-CnkE9Cro.js";import"./CartesianAxis-Bh3d9Lh0.js";import"./Layer-D3pC06bl.js";import"./Text-KIsFrPBE.js";import"./ZIndexLayer-BvkxdUWX.js";import"./Label-C7mlgAOB.js";import"./types-W_oE5NIh.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-BUpvZVf1.js";import"./Curve-CsabU62J.js";import"./step-dnUrcW3G.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-Ds8THU3B.js";import"./dataEntryStyles-DqSCvqWn.js";import"./ActivePoints-BAPC2-77.js";import"./Dot-Bn18WJ_K.js";import"./activeStyles-BO4zexDH.js";import"./useAnimationId-DDNjxJC8.js";import"./Symbols-B678ksig.js";import"./symbol-BBIpG_kd.js";import"./ErrorBarContext-BR-xoyXl.js";import"./SetGraphicalItem-DlQk46ZF.js";import"./ActiveShapeUtils-CYVY1IMT.js";import"./useEffectiveDataKey-DIblHjOn.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
