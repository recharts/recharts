import{R as e}from"./iframe-BN7wD5hs.js";import{R as i}from"./zIndexSlice-D4dA3IXZ.js";import{C as n}from"./ComposedChart-BXo_mHlW.js";import{p}from"./Page-Cj8EiXz7.js";import{C as a}from"./CartesianGrid-CV-lReSG.js";import{X as s}from"./XAxis-BS3UX64C.js";import{Y as c}from"./YAxis-BeMuw8Od.js";import{L as d}from"./Line-CR6-GUQ8.js";import{R as g}from"./ReferenceLine-CM2XbRCF.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dt6X-qd0.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DFVCzRxb.js";import"./index-CmkkOedA.js";import"./index-CjxCcM-W.js";import"./RechartsWrapper-C1g9ocGv.js";import"./axisSelectors-BeeOIKqV.js";import"./viewport-C8EEdr0i.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-C8Lq5t3i.js";import"./index-DNBQX9N7.js";import"./renderedTicksSlice-BlTliyMa.js";import"./index-Uc7XPhJa.js";import"./fillDefinitions-Tku9J-tY.js";import"./CartesianChart-BvJ8LFnC.js";import"./chartDataContext-1SZEkFBQ.js";import"./CategoricalChart-DdepnSNy.js";import"./getTicks-Dmtt47Fw.js";import"./Text-D9rCtmBd.js";import"./ZIndexLayer-DOh4SXN8.js";import"./CartesianAxis-BHZkA_7C.js";import"./tags-1ets24TJ.js";import"./Layer-DtgHBlqx.js";import"./Label-DrudBilM.js";import"./types-sauSDw9q.js";import"./zoomAnimationRegistry-2H-nTYD-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-BzQYd4kL.js";import"./step-aAZZi_k3.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BmQCDZJP.js";import"./dataEntryStyles-BKwjkqCe.js";import"./ActivePoints-DuyxFyrk.js";import"./Dot-CVArCTtn.js";import"./Symbols-CpHDgMLx.js";import"./symbol-DY-D89TU.js";import"./activeStyles-FSHZC1UF.js";import"./ErrorBarContext-BjElu6Ur.js";import"./SetGraphicalItem-BH2-ZyWu.js";import"./useIsDotOffScreen-BKpU7DWz.js";import"./ActiveShapeUtils-gxBRvWjD.js";import"./useEffectiveDataKey-C_8svSzN.js";import"./CartesianScaleHelper-C9Oze4oB.js";const he={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(a,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},le=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,le as __namedExportsOrder,he as default};
