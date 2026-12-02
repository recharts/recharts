import{R as e}from"./iframe-Bhv6Ivh7.js";import{R as i}from"./zIndexSlice-BGSrxzSL.js";import{C as n}from"./ComposedChart-duUY7vTW.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-D2oYkpx9.js";import{X as s}from"./XAxis-Dcx-PX5p.js";import{Y as c}from"./YAxis-Dslsy9w_.js";import{L as d}from"./Line-BCfLQO5O.js";import{R as g}from"./ReferenceLine-2pqZjJSr.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Tf2BE905.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BGvj3TY7.js";import"./index-C3D7TXBy.js";import"./index-CHwuv0yx.js";import"./RechartsWrapper-n7CwVPln.js";import"./axisSelectors-Dm9VYkR7.js";import"./polarAxisSelectors-Cru3LNIP.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DflXTVq6.js";import"./index-CeZtjNrb.js";import"./index-B9u6GPar.js";import"./renderedTicksSlice-DaEfy1Xx.js";import"./index-4biOgprN.js";import"./fillDefinitions-Ny-dxqLg.js";import"./CartesianChart-dY9s-Snj.js";import"./chartDataContext-DGESNEbp.js";import"./CategoricalChart-CU7aXLtC.js";import"./CartesianAxis-D0GMwyVk.js";import"./Layer-BbisCJki.js";import"./Text-D09zj_Nf.js";import"./ZIndexLayer-DjHEC3xF.js";import"./Label-vTO5h2mE.js";import"./types-PXk-_FJK.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-BTS9pPd4.js";import"./Curve-Btivpzec.js";import"./step-BXPUqF_9.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-D5YwYzFV.js";import"./dataEntryStyles-CXtKz3Gs.js";import"./ActivePoints-B8E0qZ8o.js";import"./Dot-gvqvg3Ii.js";import"./activeStyles-2a5MoTqI.js";import"./useAnimationId-ChmYqMUR.js";import"./Symbols-CMIaj3RX.js";import"./symbol-Cg9NAZdQ.js";import"./ErrorBarContext-gGiA9tf6.js";import"./SetGraphicalItem-Dr1MNmyO.js";import"./ActiveShapeUtils-GVehEF75.js";import"./useEffectiveDataKey-CcQwfML6.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
