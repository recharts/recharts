import{R as t}from"./iframe-BZvJ1PM7.js";import{x as a}from"./RechartsWrapper-Dk-HdjXm.js";import{R as p}from"./zIndexSlice-C-GiFEVG.js";import{C as n}from"./ComposedChart-DJ6gHs6P.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-Cwx5u5_x.js";import{X as l}from"./XAxis-TRIdngzh.js";import{Y as h}from"./YAxis-BZqH_ii5.js";import{L as c}from"./Legend-BSBqx1qM.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DGmd7J6b.js";import"./get-cmkoey9f.js";import"./axisSelectors-DSTvNXje.js";import"./redux-toolkit.esm-BDtH1X8R.js";import"./index-BtXYmnGB.js";import"./index-BUuvhhVH.js";import"./polarAxisSelectors-B7OhplEi.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DH-Qleto.js";import"./index-DlsOTnqa.js";import"./index-Dn9O9r4e.js";import"./renderedTicksSlice-qxrocVJv.js";import"./index-Bax8DsWb.js";import"./fillDefinitions-B2BAUBhN.js";import"./CartesianChart-Dvkb8LSg.js";import"./chartDataContext-DO502E5z.js";import"./CategoricalChart-BKvy85zs.js";import"./getRadiusAndStrokeWidthFromDot-BoIK2xZ1.js";import"./Layer-Dnf8nPwn.js";import"./Curve-CrIk8KNx.js";import"./types-WVK27M0H.js";import"./step-DMsw7KKb.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BF8isBFK.js";import"./dataEntryStyles-oXX26DHp.js";import"./Label-BoVTj495.js";import"./Text-FmpLt8Cr.js";import"./ZIndexLayer-hL0SmK00.js";import"./ActivePoints-Buy9VTzA.js";import"./Dot-Df-7l-O2.js";import"./activeStyles-DsjY3PjB.js";import"./useAnimationId-Dbyj16JX.js";import"./Symbols-C1xQBc83.js";import"./symbol-D_Ma09Cd.js";import"./ErrorBarContext-CzHdDCLf.js";import"./SetGraphicalItem-BnmO-A6A.js";import"./ActiveShapeUtils-BJGYi4fc.js";import"./useEffectiveDataKey-C1IiMlcY.js";import"./CartesianAxis-DPvYgiCW.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-Bh8OwQM6.js";import"./uniqBy-CbH-PTF7.js";import"./iteratee-CI_qFSmI.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
