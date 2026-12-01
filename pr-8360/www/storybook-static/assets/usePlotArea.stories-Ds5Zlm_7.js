import{R as t}from"./iframe-YO__gFVG.js";import{z as a}from"./RechartsWrapper-DUYR-BE2.js";import{R as p}from"./zIndexSlice-Cf9o9RAU.js";import{C as n}from"./ComposedChart-BCg6gsNZ.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-BNA13sWn.js";import{X as l}from"./XAxis-DwN_bcXv.js";import{Y as h}from"./YAxis-Du29HPWx.js";import{L as c}from"./Legend-BIFwnCQB.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-ClaMuBpj.js";import"./get-CjriyByo.js";import"./axisSelectors-Cc8JJNDw.js";import"./redux-toolkit.esm-Bvw5gtqz.js";import"./index-DD0anKWK.js";import"./index-TwnMK0gz.js";import"./polarAxisSelectors-C-Q1yNoD.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-D_xLVi33.js";import"./index-BzyuUfxA.js";import"./index-BlnV6Iw4.js";import"./renderedTicksSlice-DEevquxd.js";import"./index-BnvLAkiZ.js";import"./fillDefinitions-CTfJjxO_.js";import"./CartesianChart-BGnhN9MA.js";import"./chartDataContext-D66cWnFo.js";import"./CategoricalChart-MFZ5Dl1v.js";import"./getRadiusAndStrokeWidthFromDot-W0S5wHqz.js";import"./Layer-Dk1VAaha.js";import"./Curve-BZXDVOsg.js";import"./types-uFHLFRBi.js";import"./step-B9RlbKJ5.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-BIG_wKsG.js";import"./Label-DplVvtsd.js";import"./Text-BD2HJFbk.js";import"./ZIndexLayer-BdYpuVK7.js";import"./ActivePoints-1YkbvJOl.js";import"./Dot-C1C3rgwZ.js";import"./activeStyles-BaMV93K9.js";import"./useAnimationId-CpHsVcYn.js";import"./Symbols-BwidfYja.js";import"./symbol-DB6vk-1F.js";import"./ErrorBarContext-Ds-O_y7c.js";import"./SetGraphicalItem-E9ZmCwq_.js";import"./ActiveShapeUtils-O8tfyViN.js";import"./useEffectiveDataKey-DHKbT2hg.js";import"./CartesianAxis-B47BEavE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-DJJt_qth.js";import"./uniqBy-C3ijKLRD.js";import"./iteratee-DT4jw7BT.js";import"./isArguments-yB-y1yaH.js";const gt={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ut=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
