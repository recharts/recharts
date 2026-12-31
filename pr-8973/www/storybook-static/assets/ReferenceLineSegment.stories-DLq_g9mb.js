import{R as e}from"./iframe-CPvxloKG.js";import{R as i}from"./zIndexSlice-ByjB8jSj.js";import{C as n}from"./ComposedChart-Ch7c-5L2.js";import{p}from"./Page-Cj8EiXz7.js";import{C as a}from"./CartesianGrid-ChE8RUYc.js";import{X as s}from"./XAxis-Bu78uszS.js";import{Y as c}from"./YAxis-B7pXQHo9.js";import{L as d}from"./Line-Cx_oNRMh.js";import{R as g}from"./ReferenceLine-CJ-f4VN_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CX--t6wj.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BPfGM0UO.js";import"./index-BMBjg64P.js";import"./index-CcGUBG9N.js";import"./RechartsWrapper-DxZ6nUDc.js";import"./axisSelectors-BpgMU7gT.js";import"./viewport-u_s62_-G.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Cy3yz5-h.js";import"./index-WCO87muc.js";import"./renderedTicksSlice-DG4Ub93x.js";import"./index-1BijX_WV.js";import"./fillDefinitions-upGl5Hwb.js";import"./CartesianChart-Cj66w-MQ.js";import"./chartDataContext-DSwiNLHn.js";import"./CategoricalChart-XY4ZGoR7.js";import"./getTicks-CyXwXNac.js";import"./Text-CO5K6Qk9.js";import"./ZIndexLayer-DKLpy8s2.js";import"./CartesianAxis-C9jEP-ZJ.js";import"./tags-1ets24TJ.js";import"./Layer-D7t6myoG.js";import"./Label-DX_dgRrz.js";import"./types-BoNRr0Gt.js";import"./zoomAnimationRegistry-Jgzp-3W-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-C6eu-7xN.js";import"./step-CCM410MA.js";import"./path-BBMZd4YL.js";import"./useAnimationId-lwBtZNzD.js";import"./dataEntryStyles-CElVtopo.js";import"./ActivePoints-CMj5sExT.js";import"./Dot-BjdluiIL.js";import"./Symbols-CfddKfo7.js";import"./symbol-9H2w6PeS.js";import"./activeStyles-DMMPTXcZ.js";import"./ErrorBarContext-MrE16R4a.js";import"./SetGraphicalItem-9U5XtdQh.js";import"./useIsDotOffScreen-C2IjsVvz.js";import"./ActiveShapeUtils-DJTGawMb.js";import"./useEffectiveDataKey-BNZdDgw1.js";import"./CartesianScaleHelper-C9Oze4oB.js";const he={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(a,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},le=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
