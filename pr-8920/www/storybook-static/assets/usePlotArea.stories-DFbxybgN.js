import{R as t}from"./iframe-BN7wD5hs.js";import{E as a}from"./RechartsWrapper-C1g9ocGv.js";import{R as p}from"./zIndexSlice-D4dA3IXZ.js";import{C as n}from"./ComposedChart-BXo_mHlW.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CR6-GUQ8.js";import{X as l}from"./XAxis-BS3UX64C.js";import{Y as h}from"./YAxis-BeMuw8Od.js";import{L as c}from"./Legend-Dzp2MV0G.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dt6X-qd0.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BeeOIKqV.js";import"./redux-toolkit.esm-DFVCzRxb.js";import"./index-CmkkOedA.js";import"./index-CjxCcM-W.js";import"./viewport-C8EEdr0i.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-C8Lq5t3i.js";import"./index-DNBQX9N7.js";import"./renderedTicksSlice-BlTliyMa.js";import"./index-Uc7XPhJa.js";import"./fillDefinitions-Tku9J-tY.js";import"./CartesianChart-BvJ8LFnC.js";import"./chartDataContext-1SZEkFBQ.js";import"./CategoricalChart-DdepnSNy.js";import"./once-Cymp7K-m.js";import"./Layer-DtgHBlqx.js";import"./Curve-BzQYd4kL.js";import"./types-sauSDw9q.js";import"./step-aAZZi_k3.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-2H-nTYD-.js";import"./useAnimationId-BmQCDZJP.js";import"./dataEntryStyles-BKwjkqCe.js";import"./Label-DrudBilM.js";import"./Text-D9rCtmBd.js";import"./ZIndexLayer-DOh4SXN8.js";import"./ActivePoints-DuyxFyrk.js";import"./Dot-CVArCTtn.js";import"./Symbols-CpHDgMLx.js";import"./symbol-DY-D89TU.js";import"./activeStyles-FSHZC1UF.js";import"./ErrorBarContext-BjElu6Ur.js";import"./SetGraphicalItem-BH2-ZyWu.js";import"./useIsDotOffScreen-BKpU7DWz.js";import"./ActiveShapeUtils-gxBRvWjD.js";import"./useEffectiveDataKey-C_8svSzN.js";import"./CartesianAxis-BHZkA_7C.js";import"./tags-1ets24TJ.js";import"./getTicks-Dmtt47Fw.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
