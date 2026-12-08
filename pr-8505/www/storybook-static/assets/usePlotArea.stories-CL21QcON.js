import{R as t}from"./iframe-BsA5CqBd.js";import{x as a}from"./RechartsWrapper-Crxvf9tg.js";import{R as p}from"./zIndexSlice-CTZSpi5O.js";import{C as n}from"./ComposedChart-Doexkm7o.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CCcKNfR_.js";import{X as l}from"./XAxis-B85BYO7c.js";import{Y as h}from"./YAxis-DzW9XyOx.js";import{L as c}from"./Legend-Dt1U3Yov.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D0MGdvzl.js";import"./get-cmkoey9f.js";import"./axisSelectors-CReshegT.js";import"./redux-toolkit.esm-B_8Wiiux.js";import"./index-PunbISYg.js";import"./index-D0TQYY7T.js";import"./polarAxisSelectors-Bdyzbo77.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B-lx83Er.js";import"./index-D5Xihwx6.js";import"./index-BIzYBGV9.js";import"./renderedTicksSlice-aPHagn_p.js";import"./index-CUhLLS6l.js";import"./fillDefinitions-mS04Aa88.js";import"./CartesianChart-CGtpD0iU.js";import"./chartDataContext-C40hO9Gt.js";import"./CategoricalChart-iNKXwlae.js";import"./getRadiusAndStrokeWidthFromDot-Cgb_ZLVh.js";import"./Layer-B48BI3jL.js";import"./Curve-BGA6gQCq.js";import"./types-a5VdLqQm.js";import"./step-C0m9nBVz.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DW6r_wDx.js";import"./useAnimationId-D6kfLwxh.js";import"./dataEntryStyles-Cpzy94PD.js";import"./Label-D5k2RUrt.js";import"./Text-DA6eptO8.js";import"./ZIndexLayer-v9oHYZtO.js";import"./ActivePoints-TRt032LU.js";import"./Dot-Dlh4-uv3.js";import"./activeStyles-BqIozJbk.js";import"./Symbols-SIMQor86.js";import"./symbol-DWOeKtWf.js";import"./ErrorBarContext-mNJu_IuT.js";import"./SetGraphicalItem-BMTnOHVc.js";import"./ActiveShapeUtils-BtWY_F6n.js";import"./useEffectiveDataKey-DYSuUzVX.js";import"./CartesianAxis-Ci87u8wd.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Dl987FLv.js";import"./uniqBy-Dw--HoiA.js";import"./iteratee-DmHjcMYQ.js";import"./isArguments-xMFJhV03.js";const gt={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ut=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'usePlotAreaExample',
  render: (args: Args) => {
    return <ResponsiveContainer width={args.width} height={args.height}>
        <ComposedChart data={pageData} margin={args.margin} style={args.style}>
          <Line dataKey="pv" />
          <XAxis dataKey="name" />
          <YAxis />
          <Legend />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: {
    width: '100%',
    height: 400,
    margin: {
      top: 30,
      right: 170,
      bottom: 30,
      left: 120
    },
    style: {
      border: '1px solid #ccc'
    }
  }
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,ut as __namedExportsOrder,gt as default};
