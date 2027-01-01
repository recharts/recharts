import{R as e}from"./iframe-BHLxsErv.js";import{R as i}from"./zIndexSlice-DuDl7J_K.js";import{C as n}from"./ComposedChart-Bf1UyQri.js";import{p}from"./Page-Cj8EiXz7.js";import{C as a}from"./CartesianGrid-XER1zvc8.js";import{X as s}from"./XAxis-DEjSL58n.js";import{Y as c}from"./YAxis-D-hbpE9o.js";import{L as d}from"./Line-DEnfD6qd.js";import{R as g}from"./ReferenceLine-DoxMg_Ua.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D9_D9oSG.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CtwsjVi9.js";import"./index-BjsgDy_G.js";import"./index-D7JqYC0Q.js";import"./RechartsWrapper-DCysvE-S.js";import"./axisSelectors-C11jLlUn.js";import"./viewport-BVg74C6H.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-C---9BIn.js";import"./index-BdlNd7s7.js";import"./renderedTicksSlice-BW21iHxV.js";import"./index-BOQmqhVE.js";import"./fillDefinitions-DN6vvyj6.js";import"./CartesianChart-Dy49GS_Z.js";import"./chartDataContext-CwSwdA2l.js";import"./CategoricalChart-rpCNmgFu.js";import"./getTicks-D_KEvp6M.js";import"./Text-uakaZCNy.js";import"./ZIndexLayer-R7LIoUs5.js";import"./CartesianAxis-D8nBq3x0.js";import"./tags-1ets24TJ.js";import"./Layer-hnLUSUm6.js";import"./Label-B_JJDc6x.js";import"./types-CkIphJwW.js";import"./zoomAnimationRegistry-eQsvJYuJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-CEuyBIoi.js";import"./step-C4csAETq.js";import"./path-BBMZd4YL.js";import"./useAnimationId-aE4OO7Af.js";import"./dataEntryStyles-sfY_t1NW.js";import"./ActivePoints-CPHZ-MO1.js";import"./Dot-BS0umqqY.js";import"./Symbols-DvZe4G0d.js";import"./symbol-DNw_H4SP.js";import"./activeStyles-KUjTZ6J0.js";import"./ErrorBarContext-C-RldK80.js";import"./SetGraphicalItem-Ct-_mR2V.js";import"./useIsDotOffScreen-X0gmG9Ya.js";import"./ActiveShapeUtils-CaHnkh7P.js";import"./useEffectiveDataKey-6EC-OI0a.js";import"./CartesianScaleHelper-C9Oze4oB.js";const he={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(a,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},le=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
