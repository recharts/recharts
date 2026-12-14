import{R as t}from"./iframe-Cn0vt1m3.js";import{x as a}from"./RechartsWrapper-gwNtRx_I.js";import{R as p}from"./zIndexSlice-DZycfDml.js";import{C as n}from"./ComposedChart-BP06Wg4b.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-DXFZ6OHO.js";import{X as l}from"./XAxis-B5BiyGuM.js";import{Y as h}from"./YAxis-aXZHi1Pq.js";import{L as c}from"./Legend-CYqBXNvd.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-dUStidEe.js";import"./get-DkFe6FfX.js";import"./axisSelectors-65H2gooO.js";import"./redux-toolkit.esm-COYrQXF9.js";import"./index-CusiHegt.js";import"./index-CeW_Gknz.js";import"./polarAxisSelectors-DYEDFUf0.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BIDRZzDc.js";import"./index-GHTaOY3Z.js";import"./renderedTicksSlice-lTq10NaO.js";import"./index-Dp7ni2L9.js";import"./fillDefinitions-BEO1cjho.js";import"./CartesianChart-lCiuNe6I.js";import"./chartDataContext-Co5rFxFi.js";import"./CategoricalChart-ZBA_mHXT.js";import"./getRadiusAndStrokeWidthFromDot-lrdTY94e.js";import"./Layer-BLuxwF41.js";import"./Curve-Cmb6QCEW.js";import"./types-DnHpXXGJ.js";import"./step-Fu5OgL-J.js";import"./path-BBMZd4YL.js";import"./useAnimationId-D30qqIiV.js";import"./dataEntryStyles-BOnsA8Kt.js";import"./Label-DERbsxdd.js";import"./Text-5cqgW5Nx.js";import"./ZIndexLayer-KExQuciy.js";import"./ActivePoints-C-U4cHnH.js";import"./Dot-CZ_nk1gj.js";import"./activeStyles-BDo0woUc.js";import"./Symbols-BzbQ9c_7.js";import"./symbol-CQdnrPfH.js";import"./ErrorBarContext-CqUgqN4j.js";import"./SetGraphicalItem-BIGswzdD.js";import"./ActiveShapeUtils-DuakjDBC.js";import"./useEffectiveDataKey-D2ejUlrr.js";import"./CartesianAxis-BxP4Xmaa.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
