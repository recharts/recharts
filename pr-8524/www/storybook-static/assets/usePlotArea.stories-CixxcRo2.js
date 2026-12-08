import{R as t}from"./iframe-ieYBWTn6.js";import{z as a}from"./RechartsWrapper-DbX1ILWm.js";import{R as p}from"./zIndexSlice-pqhXpRLi.js";import{C as n}from"./ComposedChart-BTbKSRWG.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CVeovP5l.js";import{X as l}from"./XAxis-DDZAAiAX.js";import{Y as h}from"./YAxis-JC0oKklN.js";import{L as c}from"./Legend-CLUeOxaL.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BCmnxFMc.js";import"./get-DleaNqK5.js";import"./axisSelectors-8_m_deUC.js";import"./redux-toolkit.esm-CHCdqMSX.js";import"./index-A8M7zU8Q.js";import"./index-ByBvgXaf.js";import"./polarAxisSelectors-DutgliCu.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DEYZTl1e.js";import"./index-CboyX24T.js";import"./renderedTicksSlice-CXsOVUZ5.js";import"./index-hiAskVMN.js";import"./fillDefinitions-B0Rbvc-a.js";import"./CartesianChart-DPlMYqeS.js";import"./chartDataContext-6dY60kkl.js";import"./CategoricalChart-D_oCqT60.js";import"./getRadiusAndStrokeWidthFromDot-DXka_Cwe.js";import"./Layer-D314bt9I.js";import"./Curve-B5D59iUy.js";import"./types-BbIMOpzU.js";import"./step-D7BnBMK1.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CePj-01b.js";import"./useAnimationId-StBRDMOK.js";import"./dataEntryStyles-Dx0xFJWQ.js";import"./Label-CaXWeTAD.js";import"./Text-CpKDO70S.js";import"./ZIndexLayer-DIeNs9T1.js";import"./ActivePoints-CzfFGlPJ.js";import"./Dot-C04efP18.js";import"./activeStyles-CT3cOusV.js";import"./Symbols-CnQNREmm.js";import"./symbol-tp9ePVaP.js";import"./ErrorBarContext-Cd0fniwX.js";import"./SetGraphicalItem-CEn_gzGV.js";import"./ActiveShapeUtils-DLAsND50.js";import"./useEffectiveDataKey-B9nV70rL.js";import"./CartesianAxis-CFOhqtP9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ct={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},gt=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
