import{R as t}from"./iframe-25SgtaQ2.js";import{x as a}from"./RechartsWrapper-Dbo5sz8r.js";import{R as p}from"./zIndexSlice-C7M5reVY.js";import{C as n}from"./ComposedChart-BQtw_qhC.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-Dq5IQ9_3.js";import{X as l}from"./XAxis-BdN7Qk1B.js";import{Y as h}from"./YAxis-dGtGqDJA.js";import{L as c}from"./Legend-BRU87XUJ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-UBoi2Sg8.js";import"./get-DkFe6FfX.js";import"./axisSelectors-B8qBnDiG.js";import"./redux-toolkit.esm-C45XkcTN.js";import"./index-B-EcK09u.js";import"./index-C1HO_YY8.js";import"./polarAxisSelectors-Csc4DKL_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-j5TH2vaA.js";import"./index-Cd1QIUbL.js";import"./renderedTicksSlice-DMAbPBe3.js";import"./index-kXpQY95D.js";import"./fillDefinitions-PFf30y5w.js";import"./CartesianChart-w3QAO7oW.js";import"./chartDataContext-B1nrqHdl.js";import"./CategoricalChart-DxOYunwh.js";import"./getRadiusAndStrokeWidthFromDot-WgIkWlxQ.js";import"./Layer-CiCD1wu9.js";import"./Curve-CG5AexMU.js";import"./types-DysfE8QQ.js";import"./step-CKqQwnZo.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BGhdQ1FH.js";import"./dataEntryStyles-CzLMzSWp.js";import"./Label-Cm87CCdn.js";import"./Text-Cgcw9N4w.js";import"./ZIndexLayer-BSlcqeak.js";import"./ActivePoints-roKruvn3.js";import"./Dot-jpDm161s.js";import"./activeStyles-Dh1XJVdb.js";import"./Symbols-D3qEqDrP.js";import"./symbol-C12ysa3o.js";import"./ErrorBarContext-BCHP93Ye.js";import"./SetGraphicalItem-7hn-H4aM.js";import"./ActiveShapeUtils-D6QA4XHr.js";import"./useEffectiveDataKey-BAHiNkwc.js";import"./CartesianAxis-D5xGIPAL.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,ct as __namedExportsOrder,ht as default};
