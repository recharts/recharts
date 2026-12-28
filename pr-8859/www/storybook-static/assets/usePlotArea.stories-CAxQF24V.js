import{R as t}from"./iframe-DY0cab1n.js";import{E as a}from"./RechartsWrapper-CAIaUiJ6.js";import{R as p}from"./zIndexSlice-u6wS7RoV.js";import{C as n}from"./ComposedChart-CYXTAunr.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CiFB2CEd.js";import{X as l}from"./XAxis-l3egJzT5.js";import{Y as h}from"./YAxis-BP-NEMMh.js";import{L as c}from"./Legend-C3uBcWgs.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CxsggmJ9.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BlqDqP4K.js";import"./redux-toolkit.esm-dKkD9Z5R.js";import"./index-DOFGIufZ.js";import"./index-3hk24qS7.js";import"./viewport-BD9dW03t.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DJvkqKrB.js";import"./index-R6Nxc9Ds.js";import"./renderedTicksSlice-D-RW7Qgb.js";import"./index-C2_wYHP0.js";import"./fillDefinitions-lGOyA7Ua.js";import"./CartesianChart-7dLs5XKn.js";import"./chartDataContext-BhIvk1Uz.js";import"./CategoricalChart-CVjvgKoX.js";import"./once-Cymp7K-m.js";import"./Layer-CsDevnM-.js";import"./Curve--1m9e-ya.js";import"./types-DiEhtpIb.js";import"./step-vvJsijkm.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-B4s5ATPV.js";import"./useAnimationId-CBmBcdVN.js";import"./dataEntryStyles-B4iKC0SC.js";import"./Label-B6d5tSz2.js";import"./Text-DY_PIRYT.js";import"./ZIndexLayer-Cg8C5_HA.js";import"./ActivePoints-DTbYeLHl.js";import"./Dot-LEjCj3Cn.js";import"./Symbols-inzHy8iT.js";import"./symbol-DUTbga3W.js";import"./activeStyles-CgwPzNcT.js";import"./ErrorBarContext-noxEElCD.js";import"./SetGraphicalItem-BXB5q6wi.js";import"./useIsDotOffScreen-Dzr0f1Fa.js";import"./ActiveShapeUtils-CYihIWyy.js";import"./useEffectiveDataKey-lgH-Pndi.js";import"./CartesianAxis-BV3e1D9D.js";import"./tags-1ets24TJ.js";import"./getTicks-BwDyCP0h.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,At as __namedExportsOrder,ut as default};
