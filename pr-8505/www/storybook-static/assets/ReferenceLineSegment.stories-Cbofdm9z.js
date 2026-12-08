import{R as e}from"./iframe-BsA5CqBd.js";import{R as i}from"./zIndexSlice-CTZSpi5O.js";import{C as n}from"./ComposedChart-Doexkm7o.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-BMk4JttY.js";import{X as s}from"./XAxis-B85BYO7c.js";import{Y as c}from"./YAxis-DzW9XyOx.js";import{L as d}from"./Line-CCcKNfR_.js";import{R as g}from"./ReferenceLine-DtDgWlau.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D0MGdvzl.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-B_8Wiiux.js";import"./index-PunbISYg.js";import"./index-D0TQYY7T.js";import"./RechartsWrapper-Crxvf9tg.js";import"./axisSelectors-CReshegT.js";import"./polarAxisSelectors-Bdyzbo77.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B-lx83Er.js";import"./index-D5Xihwx6.js";import"./index-BIzYBGV9.js";import"./renderedTicksSlice-aPHagn_p.js";import"./index-CUhLLS6l.js";import"./fillDefinitions-mS04Aa88.js";import"./CartesianChart-CGtpD0iU.js";import"./chartDataContext-C40hO9Gt.js";import"./CategoricalChart-iNKXwlae.js";import"./CartesianAxis-Ci87u8wd.js";import"./Layer-B48BI3jL.js";import"./Text-DA6eptO8.js";import"./ZIndexLayer-v9oHYZtO.js";import"./Label-D5k2RUrt.js";import"./types-a5VdLqQm.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-Cgb_ZLVh.js";import"./Curve-BGA6gQCq.js";import"./step-C0m9nBVz.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DW6r_wDx.js";import"./useAnimationId-D6kfLwxh.js";import"./dataEntryStyles-Cpzy94PD.js";import"./ActivePoints-TRt032LU.js";import"./Dot-Dlh4-uv3.js";import"./activeStyles-BqIozJbk.js";import"./Symbols-SIMQor86.js";import"./symbol-DWOeKtWf.js";import"./ErrorBarContext-mNJu_IuT.js";import"./SetGraphicalItem-BMTnOHVc.js";import"./ActiveShapeUtils-BtWY_F6n.js";import"./useEffectiveDataKey-DYSuUzVX.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
