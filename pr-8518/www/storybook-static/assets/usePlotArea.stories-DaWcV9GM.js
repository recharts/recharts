import{R as t}from"./iframe-E2wcIDtR.js";import{x as a}from"./RechartsWrapper-Bqaff60J.js";import{R as p}from"./zIndexSlice-BbCuaMJ2.js";import{C as n}from"./ComposedChart-bDawSOkp.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-DXB_uvLx.js";import{X as l}from"./XAxis-BACCkBRE.js";import{Y as h}from"./YAxis-DB9HqXLt.js";import{L as c}from"./Legend-BomoSgbZ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CQWiHgeL.js";import"./get-cmkoey9f.js";import"./axisSelectors-1_VXAR5r.js";import"./redux-toolkit.esm-JYS2LPTP.js";import"./index-DFaZdhyt.js";import"./index-hXWgREqP.js";import"./polarAxisSelectors-CLKv90AN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DBTdbjfD.js";import"./index-BtXmyFse.js";import"./index-BqyOvZtk.js";import"./renderedTicksSlice-C9iZYB8o.js";import"./index-NlhXn3Cm.js";import"./fillDefinitions-Cxe_LDcY.js";import"./CartesianChart-CG6C3Nm0.js";import"./chartDataContext-CZj1s5cg.js";import"./CategoricalChart-CzY63iWh.js";import"./getRadiusAndStrokeWidthFromDot-CBZZA28J.js";import"./Layer-C0YkVr4L.js";import"./Curve-BO6ohFie.js";import"./types-CNtmp2K0.js";import"./step-DXBlY-sp.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CMbPFI3N.js";import"./useAnimationId-MJu2JxDZ.js";import"./dataEntryStyles-SUklJBkP.js";import"./Label-CrkP2NEu.js";import"./Text-B5hhXUlk.js";import"./ZIndexLayer-DiT_7wTz.js";import"./ActivePoints-B3JxMZDK.js";import"./Dot-sEMW3_UL.js";import"./activeStyles-VIZpZPiM.js";import"./Symbols-BSa62ojo.js";import"./symbol-9xdGTtdD.js";import"./ErrorBarContext-CFM-pUjM.js";import"./SetGraphicalItem-DSZwGaxw.js";import"./ActiveShapeUtils-Cv1y-IwC.js";import"./useEffectiveDataKey-CMKfSmKy.js";import"./CartesianAxis-opLehof3.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-RgFq3-Au.js";import"./uniqBy-BQ6R7vPR.js";import"./iteratee-CNpaHrQ4.js";import"./isArguments-_9Z2AqP1.js";const gt={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ut=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
