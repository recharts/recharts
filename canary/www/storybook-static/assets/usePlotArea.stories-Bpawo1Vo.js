import{R as t}from"./iframe-CnoVd_8e.js";import{z as a}from"./RechartsWrapper-CrBt6PjW.js";import{R as p}from"./zIndexSlice-Zsyf6swR.js";import{C as n}from"./ComposedChart-BD3sdjm5.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CJdCGILq.js";import{X as l}from"./XAxis-CY_C3YBd.js";import{Y as h}from"./YAxis-jpFlTFqg.js";import{L as c}from"./Legend-CNW13s3b.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C7nEj3Xv.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DGvmxJ2s.js";import"./redux-toolkit.esm-DAu7biLL.js";import"./index-CAxsfznq.js";import"./index-B0TanY0E.js";import"./polarAxisSelectors-CQRc8i_v.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CnsImnS_.js";import"./index-JhRc-Dut.js";import"./renderedTicksSlice-mGaxcpmH.js";import"./index-CHGYsvNW.js";import"./fillDefinitions-CEDcx9Jm.js";import"./CartesianChart-CeYrP8L5.js";import"./chartDataContext-DGDwMPv6.js";import"./CategoricalChart-BY9KjObd.js";import"./once-Cymp7K-m.js";import"./Layer-CqI3KvzE.js";import"./Curve-CwToZ1LO.js";import"./types-BgHvzLmR.js";import"./step-BSTon0M6.js";import"./path-BBMZd4YL.js";import"./useAnimationId-3kdzpKml.js";import"./dataEntryStyles-Oq3eRI_q.js";import"./Label-POoquyfE.js";import"./Text-D50O3KIC.js";import"./ZIndexLayer-XYclabAE.js";import"./ActivePoints-B72EnQq9.js";import"./Dot-BXU5_du2.js";import"./Symbols-ytnZ4V5N.js";import"./symbol-BuqHi4oJ.js";import"./activeStyles-BesdWYZG.js";import"./ErrorBarContext-B66qZHVD.js";import"./SetGraphicalItem-BjgLSmkp.js";import"./useIsDotOffScreen-C4pT0uZB.js";import"./ActiveShapeUtils-DJOdCboD.js";import"./useEffectiveDataKey-G4F1w6ib.js";import"./CartesianAxis-u5isw9DY.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ct={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},gt=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,gt as __namedExportsOrder,ct as default};
