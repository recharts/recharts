import{R as t}from"./iframe-CE30wJkH.js";import{E as a}from"./RechartsWrapper-Y5_v8o-6.js";import{R as p}from"./zIndexSlice-CuoRFupd.js";import{C as n}from"./ComposedChart-C2eieBCO.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-h9mb_n_i.js";import{X as l}from"./XAxis-BStF43uH.js";import{Y as h}from"./YAxis-yheFwncj.js";import{L as c}from"./Legend-BI0UetR0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-qTH-B0FL.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Cx7lOYIG.js";import"./redux-toolkit.esm-B2dMqkwe.js";import"./index-np7ec9ju.js";import"./index-B73d7Wj-.js";import"./viewport-DQWU9V8a.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DLGM_gSZ.js";import"./index--Yj5DNTS.js";import"./renderedTicksSlice-BWWWEA0b.js";import"./index-DandOPiY.js";import"./fillDefinitions-DlaXsMHM.js";import"./CartesianChart-DzY6zlLF.js";import"./chartDataContext-XJoGnfiO.js";import"./CategoricalChart-DfTtwx5j.js";import"./once-Cymp7K-m.js";import"./Layer-BhrmgyQm.js";import"./Curve-DsQuXdIw.js";import"./types-cMXtuxtn.js";import"./step-BMAIcd8O.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-DmndC3QA.js";import"./useAnimationId-lZQrHqcO.js";import"./dataEntryStyles-C0yoUv24.js";import"./Label-Dluf6l4j.js";import"./Text-hbQ1VhZ5.js";import"./ZIndexLayer-PUvnz1eC.js";import"./ActivePoints-TsXLBYdZ.js";import"./Dot-Dv1IfH8l.js";import"./Symbols-Mfjcyrc2.js";import"./symbol-DBs44IHy.js";import"./activeStyles-D8o_A5o8.js";import"./ErrorBarContext-B6hxXpUJ.js";import"./SetGraphicalItem-Ds5jCRUz.js";import"./useIsDotOffScreen-W8rs5cC8.js";import"./ActiveShapeUtils-BIv2KQd5.js";import"./useEffectiveDataKey-BP8LuezO.js";import"./CartesianAxis-sSt89M5M.js";import"./tags-1ets24TJ.js";import"./getTicks-BfTHXF8L.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
